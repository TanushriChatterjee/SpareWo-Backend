const db = require("../../../../config/database");

async function createMessage(messages) {
    try {
        const { senderId, receiverId = '', message, img } = messages;

        if (!senderId || !receiverId) {
            return { status: 400, msg: "Sender Id and Receiver Id is mandatory" }
        }

        if (senderId === receiverId) {
            return { status: 400, msg: 'Sender ID and receiver ID cannot be the same' };
        }

        const senderInt = parseInt(senderId);
        const receiverInt = parseInt(receiverId);

        const senderExists = await db.user.findByPk(senderInt);
        if (!senderExists) {
            const productWithSender = await db.profile.findByPk(senderInt);
            if (!productWithSender) {
                return { status: 400, msg: "Sender Id does not exist" };
            }
        }

        const receiverExists = await db.user.findByPk(receiverInt);
        if (!receiverExists) {
            const productWithReceiver = await db.profile.findByPk(receiverInt);
            if (!productWithReceiver) {
                return { status: 400, msg: "Receiver Id does not exist" };
            }
        }

        let conversationId;
        if (receiverId) {
            const query = `
            SELECT id FROM conversations WHERE JSON_CONTAINS(members, ?) AND JSON_CONTAINS(members, ?) LIMIT 1`;
            const [existingConversation] = await db.sequelize.query(query, {
                replacements: [JSON.stringify([senderInt]), JSON.stringify([receiverInt])],
                type: db.sequelize.QueryTypes.SELECT
            });

            if (existingConversation) {
                conversationId = existingConversation.id;
            } else {
                const newConversation = await db.conversation.create({
                    members: JSON.stringify([senderInt, receiverInt])
                });
                conversationId = newConversation.id;
            }
        }

        const datetime = new Date();

        await db.message.create({ senderId, conversationId, message, img, datetime });

        return { status: 201, msg: 'Message sent successfully' };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function fetchMessage(conversationId) {
    try {
        const conversations = await db.conversation.findByPk(conversationId);
        if (!conversations) {
            return { status: 404, msg: "Conversation details not found", data: null }
        }
        const messages = await db.message.findAll({
            where: {
                conversationId,
            },
            attributes: ['id', 'conversationId', 'senderId', 'message', 'img', 'datetime']
        });

        if (messages.length === 0) {
            throw { status: 404, msg: 'Message not found', data: null };
        }

        const formattedMessages = await Promise.all(messages.map(async (message) => {
            const user = await db.user.findByPk(message.senderId, {
                attributes: ['id', 'name', 'email']
            });

            let content = {};
            if (message.message === null && message.img !== "") {
                content.img = message.img;
            } else if (message.message !== null && message.img === "") {
                content.message = message.message;
            }
            else {
                content.message = message.message;
                content.img = message.img;
            }

            const dateTime = new Date(message.datetime);
            content.date = dateTime.toLocaleDateString('en-US', {
                day: '2-digit',
                year: 'numeric',
                month: 'short'
            });
            content.time = dateTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });

            return {
                userId: user.id,
                content: content
            };
        }));

        return { status: 200, msg: 'Messages fetched successfully', baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: formattedMessages };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

module.exports = { createMessage, fetchMessage };