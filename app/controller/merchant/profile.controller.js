const profileService = require("../../service/merchant/profile.service");
const express = require("express");
const router = express.Router();
const upload = require("../../../config/multerConfig");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken = require("../../middleware/verifyToken");
const validator = require("../../middleware/validator");

router.get("/profiles", verifyToken, profiles);
router.put(
  "/profiles/:id",
  upload.single("profileImg"),
  verifyToken,
  validator.updateProfileSchema,
  updateProfile
);
router.post(
  "/profiles",
  upload.single("profileImg"),
  validator.createProfileSchema,
  createProfiles
);
router.get("/profiles/:id", verifyToken, getProfileById);
router.put("/deactivate/:id", verifyToken, validator.deactivateProfileAccountSchema, deactivateProfile);
router.get("/verify-account", updateStatus);
router.post(
  "/changePassword/:id",
  verifyToken,
  validator.changePasswordSchema,
  changePassword
);

async function profiles(req, res) {
  try {
    const profiles = await profileService.getAllProfiles();
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

async function getProfileById(req, res) {
  const { id } = req.params;
  try {
    const profile = await profileService.getProfileById(id);
    profile.phone = JSON.parse(profile.phone);
    const modifiedResponse = {
      baseImgUrl:"https://staging.sparewo.ikshudigital.com/uploads/",
      ...profile.dataValues,
      countryCode: profile.phone.countryCode,
      phoneNumber: profile.phone.number,
    };

    delete modifiedResponse.phone;
    res.json(modifiedResponse);
  } catch (error) {
    res.status(404).json({ error: "Profile not found" });
  }
}

async function updateProfile(req, res) {
  const { id } = req.params;
  const updatedProfileData = req.body;
  if (updatedProfileData.phone) {
    const phoneNumberString = updatedProfileData.phone;
    const countryCodeMatch = phoneNumberString.match(/countryISOCode: (\w+)/);
    const numberMatch = phoneNumberString.match(/number:\s*(\d+)/);
    const countryCode = countryCodeMatch ? countryCodeMatch[1] : null;
    const number = numberMatch ? numberMatch[1] : null;
    const phoneNum = { countryCode: countryCode, number: number };
    updatedProfileData.phone = JSON.stringify(phoneNum);
  }
  const { file } = req;
  if (file) {
    updatedProfileData.profileImg = file.filename;
  }

  try {
    const updatedProfile = await profileService.updateProfile(
      id,
      updatedProfileData
    );
    return res.json({ msg: "Profile Update sucessfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

async function createProfiles(req, res) {
  const newProfileData = req.body;
  const emailId = await await profileService.getProfileByEmail(
    newProfileData.email
  );
  if (emailId) {
    return res
      .status(409)
      .json({ msg: "Merchant already exists, please try to login" });
  }
  const phoneNumberString = newProfileData.phone;
  const countryCodeMatch = phoneNumberString.match(/countryISOCode: (\w+)/);
  const numberMatch = phoneNumberString.match(/number:\s*(\d+)/);
  const countryCode = countryCodeMatch ? countryCodeMatch[1] : null;
  const number = numberMatch ? numberMatch[1] : null;
  const phoneNum = { countryCode: countryCode, number: number };
  newProfileData.phone = JSON.stringify(phoneNum);

  const { file } = req;
  if (file) {
    newProfileData.profileImg = file.filename;
  }
  if (newProfileData.password) {
    const saltRounds = 10;
    try {
      newProfileData.password = await bcrypt.hash(
        newProfileData.password,
        saltRounds
      );
    } catch (error) {
      return res.status(500).json({ error: "Error hashing password" });
    }
  }

  try {
    const newProfile = await profileService.createProfile(newProfileData);
    const payload = {
      userId: newProfile.email,
      username: newProfile.password,
    };
    const secretKey = "your-secret-key";
    const expiresIn = "7d";

    const token = jwt.sign(payload, secretKey, { expiresIn });

    await profileService.updateToken(newProfile.id, token);

    const email = await profileService.sendVerificationEmail(
      token,
      newProfile.email,
      newProfile.firstName + " " + newProfile.lastName
    );
    res.status(201).json(email);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function changePassword(req, res) {
  try {
    const { id } = req.params;
    const { oldPassword, newPassword } = req.body;
    if (oldPassword == newPassword)
      return res.status(400).json({
        status: 400,
        message: "old password and new password should not be same",
      });

    const response = await profileService.changePassword(
      id,
      oldPassword,
      newPassword
    );

    if (!response) {
      res.json({ status: 404, message: "Merchant not found" });
    }

    res.status(response.status).json(response);
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
}

async function deactivateProfile(req, res) {
  const { id } = req.params;
  const updatedProfileData = req.body;
  await profileService.updateProfile(id, updatedProfileData);
  return res.status(200).json({ msg: "account deactivated successfully" });
}

async function updateStatus(req, res) {
  const token = req.query.token;

  const active = await profileService.updateStatus(token);

  const template = `
  <html>
  <head>
    <style> 
    body{
      background-color: #0F1235;
    }
    img{
      width: 170px;
      height: 88px;
    }
    .card {
      width: 400px;
      margin: 0 auto;
      padding: 20px;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
      background-color: white;
    }

    .card-header {
      text-align: center;
      font-size: 24px;
    }

    </style>
  </head>
<body>

  <div class="card">
  <div class="card-header">
    <img src="http://staging.sparewo.ikshudigital.com/uploads/image.png" alt="logo">
    <h3>${active.msg}</h3>
  </div>
  </div>
  </div>
</body>
</html>
  `;
  res.send(template);
}

module.exports = router;
