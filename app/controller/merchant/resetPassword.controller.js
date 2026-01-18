const resetPasswordService = require("../../service/merchant/resetPasssword.service");
const bcrypt = require("bcrypt");

async function requestPasswordReset(req, res) {
  const { email } = req.body;
  const expirationHours = 1;

  try {
    const user = await resetPasswordService.findUserByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }
    const token = await resetPasswordService.generateResetToken(
      user.id,
      expirationHours
    );
    await resetPasswordService.sendResetPasswordEmail(email, token);

    res.status(200).json({ message: "Password reset link sent successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function resetPassword(req, res) {
  const token = req.query.token;

  const newPassword = req.body.newPassword;

  try {
    const user = await resetPasswordService.validateResetToken(token);
    await resetPasswordService.deleteToken(token);
    const saltRounds = 10;
    let newPassword2;
    newPassword2 = await bcrypt.hash(newPassword, saltRounds);
    await resetPasswordService.updatePassword(user[0].userId, newPassword2);
    res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = {
  requestPasswordReset,
  resetPassword,
};
