const conversationService = require("../../../service/customer web/conversation/conversationService");

async function fetchConversation(req, res) {
    try {
        const { userId } = req.params;
        const conversation = await conversationService.fetchConversation(userId);
        res.status(conversation.status).json(conversation);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = {  fetchConversation };