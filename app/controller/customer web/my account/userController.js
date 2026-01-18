const userService = require("../../../service/customer web/my account/userService")

async function updateUserDOB(req, res) {
    const { userId } = req.params;
    const { dob } = req.body;

    try {
        const result = await userService.updateUserDOB(userId, dob);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function updateProfile(req, res) {
    try {
        const { userId } = req.params;
        const updatedData = req.body;
        const profileImage = req.files["profile_img"]?.[0];
        if (profileImage) {
            updatedData.profileImg = profileImage ? profileImage.filename : null;
        }
        const user = await userService.editProfileById(userId, updatedData);
        res.status(user.status).json(user);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

async function getProfileDataById(req, res) {
    try {
        const { userId } = req.params;

        const user = await userService.getProfileDataById(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function addUserAddress(req, res) {
    try {
        const { userId } = req.params;

        const result = await userService.addUserAddress(userId, req.body);

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

const editAddress = async (req, res) => {
    const { userId } = req.params;
    const { oldAddress, newAddress } = req.body;

    try {
        const result = await userService.editUserAddress(userId, oldAddress, newAddress);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

const updateUserSelectedAddress = async (req, res) => {
    const { userId } = req.params;
    const { selectedAddress } = req.body;

    try {
        const result = await userService.updateUserSelectedAddress(userId, selectedAddress);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
};

module.exports = {
    updateUserDOB,
    updateProfile,
    getProfileDataById,
    addUserAddress,
    editAddress,
    updateUserSelectedAddress
};