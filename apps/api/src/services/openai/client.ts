import OpenAI from "openai";

// Initialize the OpenAI client.
// Requires OPENAI_API_KEY to be set in the .env file.
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
