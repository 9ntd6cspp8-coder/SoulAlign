import OpenAI from "openai";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.warn("⚠️ WARNING: GROQ_API_KEY is missing in .env.local");
} else {
  console.log("✅ GROQ_API_KEY found:", apiKey.substring(0, 20) + "...");
  console.log("📝 API Key length:", apiKey.length);
  console.log("📝 API Key format check:", apiKey.startsWith('gsk_') ? '✅ Valid format' : '⚠️ Unexpected format');
}

const groq = new OpenAI({
  apiKey: apiKey || "dummy_key", // Prevent crash on build, but will fail on call if empty
  baseURL: "https://api.groq.com/openai/v1",
  dangerouslyAllowBrowser: false, // Ensure this runs on server only
});

export default groq;

