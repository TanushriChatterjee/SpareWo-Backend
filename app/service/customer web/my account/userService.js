const db = require('../../../../config/database');

async function updateUserDOB(userId, dob) {
    try {
        const user = await db.user.findByPk(userId);
        if (!user) {
            return { status: 404, msg: 'User not found' };
        }
        await user.update({ dob });
        return { status: 200, msg: 'Date of birth added successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function editProfileById(userId, updatedData) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: "User not found" }
        }

        Object.assign(user, updatedData);
        await user.save();
        return { status: 200, msg: "User updated successfully" };
    } catch (error) {
        return { status: 500, msg: error.message }
    }
}

async function getProfileDataById(userId) {
    try {
        const user = await db.user.findByPk(userId, {
            attributes: ['id', 'profileImg', 'name', 'dob', 'gender', 'email', 'countryCode', 'phone', 'selectedAddress']
        });

        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found' });
        }

        const defaultValues = getDefaultUserValues();
        Object.keys(user.dataValues).forEach(key => {
            if (user[key] === null) {
                user[key] = defaultValues[key];
            }
        });

        return { status: 200, msg: "Profile Data fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: user };

    } catch (error) {
        return { status: 500, msg: error.message, data: [] }
    }
}

const addUserAddress = async (userId, body) => {
    try {
        const { address, homeAddress, officeAddress } = body;
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        let updatedFields = {};

        if (homeAddress) {
            updatedFields.homeAddress = address;
        }

        if (officeAddress) {
            updatedFields.officeAddress = address;
        }

        await user.update(updatedFields);

        return { status: 200, msg: 'Address added successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

const editUserAddress = async (userId, oldAddress, newAddress) => {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        const updatedFields = {};

        if (user.homeAddress && user.homeAddress.toLowerCase() === oldAddress.toLowerCase()) {
            updatedFields.homeAddress = newAddress.toLowerCase();
        }

        if (user.officeAddress && user.officeAddress.toLowerCase() === oldAddress.toLowerCase()) {
            updatedFields.officeAddress = newAddress.toLowerCase();
        }

        await user.update(updatedFields);

        return { status: 200, msg: 'Address updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

const updateUserSelectedAddress = async (userId, selectedAddress) => {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        if (user.homeAddress.toLowerCase() !== selectedAddress.toLowerCase() && user.officeAddress.toLowerCase() !== selectedAddress.toLowerCase()) {
            return { status: 400, msg: 'Selected address is not valid for this user' };
        }

        await user.update({ selectedAddress });

        return { status: 200, msg: 'Selected address updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

function getDefaultUserValues() {
    return {
        profileImg: "",
        name: "",
        dob: new Date().toISOString().split('T')[0],
        gender: "male",
        email: "",
        countryCode: "+256",
        phone: "",
        selectedAddress: "",
    };
}

module.exports = {
    updateUserDOB,
    editProfileById,
    getProfileDataById,
    addUserAddress,
    editUserAddress,
    updateUserSelectedAddress
};