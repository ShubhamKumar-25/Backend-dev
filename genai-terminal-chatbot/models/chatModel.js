const Groq = require('groq-sdk');
require('dotenv').config();

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing. Add it to the .env file.");
}

const groq = new Groq({ apiKey });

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
            model: process.env.GROQ_API_MODEL || 'openai/gpt-oss-20b',
            temperature: 0.7,
            max_tokens: 1024
        });
        return response.choices[0]?.message?.content || "No response from AI.";
    }
    catch(error){
        console.error("Error fetching AI response:", error.message);
        return "Something went wrong, please try again later.";
    }
}

module.exports = {
    getAiResponse
}