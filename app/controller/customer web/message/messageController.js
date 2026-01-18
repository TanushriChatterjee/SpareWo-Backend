const messageService = require("../../../service/customer web/message/messageService");

async function createMessage(req, res) {
    try {
        const messages = await req.body;
        const profileImage = req.files["img"]?.[0];
        if (profileImage) {
            messages.img = profileImage ? profileImage.filename : null;
        }

        const message = await messageService.createMessage(messages);
        res.status(message.status).json(message);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function fetchMessage(req, res) {
    try {
        const {conversationId} = req.params;
        const message = await messageService.fetchMessage(conversationId);
        res.status(message.status).json(message);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {createMessage, fetchMessage};