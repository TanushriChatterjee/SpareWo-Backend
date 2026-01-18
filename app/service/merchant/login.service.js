const db = require('../../../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = {
  login
};
async function login(res, params) {
  const { username, password } = params;
  const user = await db.profile.findOne({ where: { email: username } });

  if (!user) {
    return res.status(404).json({ msg: 'Merchant not found, please try to sign up' });
  }
  if (!user.status) { return res.status(404).json({ msg: 'Account Deactivated' }); }


  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({ msg: 'Password does not match, please try with correct password' });

  }
  const payload = {
    userId: user.email,
    username: user.password,

  };
  const secretKey = 'your-secret-key';
  const expiresIn = '7d';

  const token = jwt.sign(payload, secretKey, { expiresIn });
  user.phone = JSON.parse(user.phone)
  const resposnse = {
    ...user.dataValues,
    token: token,
    "countryCode": user.phone.countryCode,
    "phoneNumber": user.phone.number
  }
  delete resposnse.phone;

  return resposnse;

}