const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({
    apikey: process.env.GROQ_API_KEY
});

async function getAiResponse(userMessage){
    try{
        const response = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant. answer clearly and simply.'
                },
                {
                    role: 'user',
                    content: userMessage
                }
            ],
            model: 'openai/gpt-oss-20b',
            temperature: 0.7,
            max_tokens: 1024
        });
        return response.choices[0]?.messages[0]?.content || "No response from AI.";
    }
    catch(error){
        console.error("Error fetching AI response:", error.messages);
        return "something went wrong, please try again later.";
    }
}

module.exports = {
    getAiResponse
}