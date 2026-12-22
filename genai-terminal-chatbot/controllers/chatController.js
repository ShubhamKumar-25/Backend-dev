const { getAiResponse } = require('../models/chatModel');

const {
    welcomeMessage,
    getUserInput,
    showAiResponse,
    closeChat
}  = require('../views/chatView');


async function startChat() {
    welcomeMessage();
    while(true){
        // Get user input
        const userMessage = await getUserInput();

        if (userMessage === null) {
            break;
        }
        
        // Cheack exit condition
        if(userMessage.toLowerCase().trim() === "exit"){
            closeChat();
            break;
        }

        // check empty input
        if(!userMessage.trim()){
            console.log("Please enter a valid message.\n");
            continue;
        }

        // Get AI response
        console.log("\nAI is thinking...\n");
        const aiResponse = await getAiResponse(userMessage);

        // Display AI response
        showAiResponse(aiResponse);
    }
}

module.exports = {
    startChat
}

