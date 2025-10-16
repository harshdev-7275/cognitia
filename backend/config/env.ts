import dotenv from "dotenv";
dotenv.config();

export const dotenvConfig = {
    port: process.env.PORT || 5555,
    groqApiKey: process.env.GROQ_API_KEY,
}