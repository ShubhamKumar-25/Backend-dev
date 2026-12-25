const { getAiResponse } = require('../models/chatModel');

const {
    welcomeMessage,
    getUserInput,
    showAiResponse,
    closeChat
} = require('../views/chatView');

async function startChat() {
    welcomeMessage();
    
    while (true) {
        // Get user input
        const userMessage = await getUserInput();
        if (userMessage === null) {
            break;
        }
        const message = userMessage.trim();
        // Check exit condition
        if (message.toLowerCase() === "exit") {
            break;
        }
        // Check empty input
        if (!message) {
            console.log("Please enter a valid message.\n");
            continue;
        }
        try {
            console.log("\nAI is thinking...\n");
            const aiResponse = await getAiResponse(message);
            showAiResponse(aiResponse);
        } catch (error) {
            console.error("AI response nahi mila:", error.message, "\n");
        }
    }
    closeChat();
}
module.exports = {
    startChat
};