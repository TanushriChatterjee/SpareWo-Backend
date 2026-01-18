const db = require("../../../../config/database");
const { QueryTypes } = require("sequelize");

async function fetchConversation(userId) {
    try {
        const conversations = await db.sequelize.query(
            `SELECT id, members FROM conversations WHERE JSON_CONTAINS(members, ?)`,
            {
                replacements: [userId],
                type: QueryTypes.SELECT
            }
        );

        if (conversations.length === 0) {
            return { status: 404, msg: "Conversation not found for the user", data: null };
        }

        const otherUserIds = conversations
            .flatMap(conversation => conversation.members.split(/[\[\],]/))
            .filter(memberId => memberId.trim() !== '' && memberId !== userId);

        let otherUsers = await db.user.findAll({
            attributes: ['id', 'name', 'email', 'profileImg'],
            where: {
                id: otherUserIds
            }
        });

        if (otherUsers.length < otherUserIds.length) {
            const missingUserIds = otherUserIds.filter(id => !otherUsers.find(user => user.id === id));
            const profileUsers = await db.profile.findAll({
                attributes: [
                    'id',
                    [db.sequelize.literal("CONCAT(firstName, ' ', lastName)"), 'fullName'], 
                    'email',
                    'profileImg'
                ],
                where: {
                    id: missingUserIds
                }
            });            
    
            otherUsers = [...otherUsers, ...profileUsers];
        }

        const formattedConversations = conversations.map(conversation => {
            const otherUserDetails = otherUsers.filter(user => conversation.members.includes(user.id));
            const user = otherUserDetails.length > 0 ? otherUserDetails[0] : null;
            return { conversationId: conversation.id, user };
        });

        return { status: 200, msg: "Conversation fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: formattedConversations };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

module.exports = { fetchConversation };