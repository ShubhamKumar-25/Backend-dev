const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let chatClosed = false;

// Display a welcome message
function welcomeMessage(){
    console.log("\n======================");
    console.log("Welcome to the GenAI Terminal Chatbot!");
    console.log("======================\n");
    console.log("Type 'exit' to quit the chatbot.\n");
}

// Take input from user and display Ai response
function getUserInput(){
    return new Promise((resolve) => {
        if (chatClosed || rl.closed) {
            resolve(null);
            return;
        }
        rl.question('You: ', (answer) => {
            resolve(answer);
        });
    });
}

// Display AI response
function showAiResponse(response){
    console.log(`AI: ${response}\n`);
}

// Close the readline interface
function closeChat(){
    chatClosed = true;
    console.log("Thank you for using the GenAI Terminal Chatbot. Goodbye!");
    rl.close();
}

module.exports = {
    welcomeMessage,
    getUserInput,
    showAiResponse,
    closeChat
}