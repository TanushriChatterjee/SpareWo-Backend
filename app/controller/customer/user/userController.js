const userService = require('../../../service/customer/user/userService');

async function createUser(req, res) {
    try {
        const user = await userService.createUser(req.body);

        res.status(user.status).json(user);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function signInUser(req, res) {
    try {
        const { email, password } = req.body;
        const user = await userService.signInUser(email, password);

        res.status(user.status).json(user);
    } catch (error) {
        res.status(401).json({ status: 401, msg: error.message });
    }
}

async function updateUserDetails(req, res) {
    try {
        const { userId } = req.params;

        const updatedDetails = req.body;
        const profileImage = req.files["profile_img"]?.[0];
        if (profileImage) {
            updatedDetails.profileImg = profileImage ? profileImage.filename : null;
        }

        const result = await userService.updateUserDetails(userId, updatedDetails);

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function addUserCar(req, res) {
    try {
        const userId = req.params.userId;
        const { car } = req.body;

        const result = await userService.addUserCar(userId, car);

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function removeUserCar(req, res) {
    try {
        const { userId } = req.params;
        const { car } = req.body;

        const result = await userService.removeUserCar(userId, car);

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function getProfileById(req, res) {
    try {
        const { userId } = req.params;

        const user = await userService.getProfileById(userId);

        res.status(user.status).json(user);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function deleteAccount(req, res) {
    try {
        const { userId } = req.params;

        const result = await userService.deleteAccount(userId);

        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function changePassword(req, res) {
    try {
        const { userId } = req.params;
        const { oldPassword, newPassword } = req.body;
        if (oldPassword == newPassword) {
            return res.status(400).json({ status: 400, msg: "old password and new password should not be same" })
        } else {
            const response = await userService.changePassword(userId, oldPassword, newPassword);
            if (!response) {
                return { status: 404, message: 'User not found' };
            }

            res.status(response.status).json(response);
        }

    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function googleLogin(req, res) {
    try {
        const result = await userService.googleLogin(req.body);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function appleLogin(req, res) {
    try {
        const result = await userService.appleLogin(req.body);
        res.status(result.status).json(result);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {
    createUser,
    signInUser,
    updateUserDetails,
    addUserCar,
    removeUserCar,
    getProfileById,
    deleteAccount,
    changePassword,
    googleLogin,
    appleLogin
};