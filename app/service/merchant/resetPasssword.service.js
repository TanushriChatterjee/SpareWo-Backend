const nodemailer = require("nodemailer");
const db = require("../../../config/database");
const config = require("../../../config.json");
const ResetPasswordTemplate = require("./../../utils/ResetPasswordTemplate");

const { QueryTypes } = require("sequelize");

async function generateResetToken(userId, expirationHours) {
  const token = generateUniqueToken();
  const expirationDate = new Date();
  expirationDate.setHours(expirationDate.getHours() + expirationHours);

  const datata = await db.resetPassword.create({
    userId,
    token,
    expirationDate,
  });
  return token;
}

async function validateResetToken(token) {
  const resetToken = await db.sequelize.query(
    "SELECT * FROM resetPasswords WHERE token = :token",
    {
      replacements: { token },
      type: QueryTypes.SELECT,
    }
  );

  if (!resetToken) {
    throw new Error("Invalid or expired reset token");
  }

  if (resetToken.expirationDate < new Date()) {
    throw new Error("Reset token has expired");
  }

  return resetToken;
}

async function updatePassword(userId, newPassword) {
  const user = await db.profile.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }
  user.password = newPassword;
  await user.save();
}

async function sendResetPasswordEmail(userEmail, resetToken) {
  const name = await db.sequelize.query(
    `SELECT firstName, lastName from profiles where email = '${userEmail}'`,
    {
      type: QueryTypes.SELECT,
    }
  );
  const fullname = name[0].firstName + " " + name[0].lastName;
  const transporter = nodemailer.createTransport(config.smtp);
  const mailOptions = {
    from: config.mailSender,
    to: userEmail,
    subject: "Reset Your Password",
    html: ResetPasswordTemplate(fullname, resetToken),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    throw new Error(error.message);
  }
}
async function findUserByEmail(userEmail) {
  const user = await db.profile.findOne({
    where: {
      email: userEmail,
    },
  });
  return user;
}

async function deleteToken(token) {
  await db.sequelize.query("DELETE FROM resetPasswords WHERE token = :token", {
    replacements: { token },
    type: QueryTypes.DELETE,
  });
  return { msg: "token deleted successfully" };
}

module.exports = {
  generateResetToken,
  validateResetToken,
  updatePassword,
  sendResetPasswordEmail,
  findUserByEmail,
  deleteToken,
};

function generateUniqueToken(length = 32) {
  const characters =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let token = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    token += characters.charAt(randomIndex);
  }

  return token;
}
