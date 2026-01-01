import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GOOGLE_AI_API_KEY;

if (!apiKey) {
  console.warn("⚠️ WARNING: GOOGLE_AI_API_KEY is missing in .env.local");
} else {
  console.log("✅ GOOGLE_AI_API_KEY found:", apiKey.substring(0, 20) + "...");
  console.log("📝 API Key length:", apiKey.length);
}

const googleAI = new GoogleGenerativeAI(apiKey || "dummy_key");

export default googleAI;

