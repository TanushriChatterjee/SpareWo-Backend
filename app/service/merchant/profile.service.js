const db = require("../../../config/database");
const nodemailer = require("nodemailer");
const { QueryTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const config = require("../../../config.json");
const verifyEmailTemplate = require("./../../utils/VerifyEmailTemplate");

module.exports = {
  getAllProfiles,
  updateProfile,
  createProfile,
  getProfileById,
  getProfileByEmail,
  sendVerificationEmail,
  updateStatus,
  updateToken,
  changePassword,
};

async function getAllProfiles() {
  try {
    const profiles = await db.profile.findAll();
    return profiles;
  } catch (error) {
    throw error;
  }
}

async function updateProfile(id, updatedProfileData) {
  try {
    const profile = await db.profile.findByPk(id);

    if (!profile) {
      throw new Error("Profile not found");
    }
    Object.assign(profile, updatedProfileData);

    await profile.save();
    return profile;
  } catch (error) {
    throw error;
  }
}

async function createProfile(profileData) {
  try {
    const newProfile = await db.profile.create(profileData);
    return newProfile;
  } catch (error) {
    throw error;
  }
}
async function getProfileById(id) {
  try {
    const profile = await db.profile.findOne({ where: { id } });

    if (!profile) {
      throw new Error("Profile not found");
    }

    return profile;
  } catch (error) {
    throw error;
  }
}
async function getProfileByEmail(email) {
  try {
    const profile = await db.profile.findOne({ where: { email } });
    return profile;
  } catch (error) {
    throw error;
  }
}

async function sendVerificationEmail(token, userEmail, user) {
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
    subject: "Verify Your Email Address",
    html: verifyEmailTemplate(fullname, token),
  };

  try {
    await transporter.sendMail(mailOptions);
    return {
      msg: "A link has been sent to your email..please verify and then login",
    };
  } catch (error) {
    throw new Error(error.message);
  }
}

async function updateStatus(token) {
  const status = await db.sequelize.query(
    "SELECT status FROM profiles WHERE token = :token",
    {
      replacements: { token: token },
      type: QueryTypes.SELECT,
    }
  );
  if (status[0].status) {
    return { msg: "Thank You, Your Email already verified" };
  }

  const active = await db.sequelize.query(
    "UPDATE profiles SET status = true WHERE token = :token",
    {
      replacements: { token: token },
      type: QueryTypes.UPDATE,
    }
  );
  if (active) {
    return { msg: "Thank you, Your Email has been verified" };
  } else {
    return { msg: "Thank You, Your Token has been expired" };
  }
}

async function updateToken(userId, token) {
  return await db.sequelize.query(
    "UPDATE profiles SET token = :token WHERE id = :userId",
    {
      replacements: { token: token, userId: userId },
      type: QueryTypes.UPDATE,
    }
  );
}

async function changePassword(id, oldPassword, newPassword) {
  try {
    const merchant = await db.profile.findByPk(id);

    if (!merchant) {
      return { status: 404, message: "User not found" };
    }

    const isPasswordValid = await bcrypt.compare(
      oldPassword,
      merchant.dataValues.password
    );
    // console.log(isPasswordValid)

    if (!isPasswordValid) {
      return { status: 401, message: "Invalid old password" };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await merchant.update({ password: hashedPassword });

    return { status: 200, message: "Password changed successfuly" };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}
