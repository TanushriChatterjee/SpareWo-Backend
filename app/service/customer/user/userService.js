const db = require('../../../../config/database');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const fs = require("fs/promises");
const path = require("path")

async function createUser(data) {
    try {
        const { email } = data;
        const findUser = await db.user.findOne({ where: { email } });
        if (findUser) {
            return { status: 500, msg: "User already exist" }
        } else {
            const user = await db.user.create(data)
            return { status: 201, id: user.id, msg: 'User created successfully' };
        }

    } catch (error) {
        return { status: 500, msg: error.message, data: [] };
    }
}

async function signInUser(email, password) {
    try {
        const user = await db.user.findOne({ where: { email } });

        if (!user) {
            return { status: 404, msg: "User not found" }
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return { status: 500, msg: "Password not valid" }
        }
        const payload = {
            userId: user.email,
            username: user.name,

        };
        const secretKey = 'your-secret-key';
        const expiresIn = '7d';

        const token = jwt.sign(payload, secretKey, { expiresIn });
        user.idToken = token;
        await user.save();

        return { status: 200, token: token, userId: user.id, msg: "Login successful" };
    } catch (error) {
        return { status: 401, msg: error.message }
    }
}

async function updateUserDetails(userId, updatedDetails) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        Object.assign(user, updatedDetails);
        await user.save();
        return { status: 200, msg: 'User details updated successfully' };
    } catch (error) {
        return { status: 500, msg: error.message }
    }
}

const addUserCar = async (userId, car) => {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        const userCars = user.cars ? user.cars.split(',').filter(Boolean) : [];

        if (!userCars.includes(car)) {
            userCars.push(car);
            const updatedCars = userCars.join(',');
            await user.update({ cars: updatedCars });
            return { status: 200, msg: 'Car added successfully' };
        } else {
            return { status: 400, msg: 'Car already exists' };
        }
    } catch (error) {
        return { status: 500, msg: error.message }
    }
};

async function removeUserCar(userId, car) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        if (typeof user.cars !== 'string') {
            return { status: 500, msg: 'User cars property is not a string' };
        }

        const userCars = user.cars.split(',').filter(Boolean);

        const index = userCars.indexOf(car);
        if (index !== -1) {
            userCars.splice(index, 1);
            const updatedCars = userCars.join(',');
            await user.update({ cars: updatedCars });

            return { status: 200, msg: 'Car removed successfully' };
        } else {
            return { status: 404, msg: 'Car not found' };
        }
    } catch (error) {
        return { status: 500, msg: error.message }
    }
}

async function getProfileById(userId) {
    try {
        const user = await db.user.findByPk(userId, {
            attributes: ['id', 'profileImg', 'name', 'email', 'countryCode', 'phone', 'cars', 'address']
        });

        if (!user) {
            return { status: 404, msg: 'User not found', data: [] };
        }

        const defaultValues = getDefaultUserValues();
        Object.keys(user.dataValues).forEach(key => {
            if (user[key] === null) {
                user[key] = defaultValues[key];
            }
        });

        return { status: 200, msg: "Profile fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: user };

    } catch (error) {
        return { status: 500, msg: error.message, data: [] }
    }
}

async function deleteAccount(userId) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return res.status(404).json({ status: 404, msg: 'User not found' });
        }

        await db.cart.destroy({
            where: { userId },
        });

        await db.customer_order.destroy({
            where: { userId },
        });

        await db.wishlist.destroy({
            where: { userId }
        });

        await user.destroy();

        if (user.profileImg) {
            const uploadsDirectory = path.join(__dirname, '..', '..', '..', 'uploads');
            const imagePath = path.join(uploadsDirectory, user.profileImg);
            await fs.unlink(imagePath);
        }

        return { status: 200, msg: 'Account deleted successfully' };
    } catch (error) {
        return { status: 500, msg: error.message }
    }
}

async function changePassword(userId, oldPassword, newPassword) {
    try {
        const user = await db.user.findByPk(userId);

        if (!user) {
            return { status: 404, msg: 'User not found' };
        }

        const isPasswordValid = await bcrypt.compare(oldPassword, user.password);

        if (!isPasswordValid) {
            return { status: 401, msg: 'Invalid old password' };
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await user.update({ password: hashedPassword });

        return { status: 200, msg: "Password changed successfuly" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function googleLogin(params) {
    try {
        var Jsonbody = {
            name: params.googleUser.displayName,
            email: params.googleUser.email,
            // gid: params.googleUser.id,
            // profileImg: params.googleUser.photoUrl,
            // accessToken: params.googleAuth.accessToken,
            idToken: params.googleAuth.idToken,
            // type: params.type,
            // hash: "",
            // role: "user",
        };
        const user = await db.user.findOne({
            where: { email: params.googleUser.email },
        });
        if (user) {
            return { status: 200, token: user.idToken, userId: user.id, msg: "Login successful" };
        } else {
            const user2 = await db.user.create(Jsonbody);
            return { status: 200, id: user2.id, msg: "User created successful" };
        }
    } catch (error) {
        return { status: 401, msg: error.message }
    }
}

async function appleLogin(params) {
    try {
        const { email, name, idToken } = params.appleUser;

        const Jsonbody = {
            name: name,
            email: email,
            idToken: idToken, 
        }

        const existingUser = await db.user.findOne({ where: { email: email } });

        if (existingUser) {
            return { status: 200, token: existingUser.idToken, userId: existingUser.id, msg: "Login successful" };
        } else {
            const newUser = await db.user.create(Jsonbody);
            return { status: 200, id: newUser.id, msg: "User created successfully" };
        }
    } catch (error) {
        return { status: 401, msg: error.message };
    }
}

// async function facebookLogin(params) {
//     try {
//         var Jsonbody = {
//             name: params.facebookUser.displayName,
//             email: params.facebookUser.email,
//             // gid: params.googleUser.id,
//             // profileImg: params.googleUser.photoUrl,
//             // accessToken: params.googleAuth.accessToken,
//             idToken: params.facebookAuth.idToken,
//             // type: params.type,
//             // hash: "",
//             // role: "user",
//         };
//         const user = await db.user.findOne({
//             where: { email: params.facebookUser.email },
//         });
//         if (user) {
//             return { status: 200, token: user.idToken, userId: user.id, msg: "Login successful" };
//         } else {
//             const user2 = await db.user.create(Jsonbody);
//             return { status: 200, id: user2.id, msg: "User created successful" };
//         }
//     } catch (error) {
//         return { status: 401, msg: error.message }
//     }
// }

function getDefaultUserValues() {
    return {
        profileImg: "",
        name: "",
        email: "",
        countryCode: "+256",
        phone: "",
        cars: "",
        address: "",
        selectedAddress: "",
        homeAddress: "",
        officeAddress: "",
        dob: new Date().toISOString().split('T')[0],
        gender: "male",
        idToken: ""
    };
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