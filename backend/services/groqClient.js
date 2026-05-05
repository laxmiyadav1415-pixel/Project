import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

let groqClientInstance;
const getGroqClientInstance = () => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GROQ_API_KEY environment variable");
  }

  if (!groqClientInstance) {
    groqClientInstance = new Groq({ apiKey });
  }

  return groqClientInstance;
};

const extractTextFromResponse = (response) => {
  const choice = response?.choices?.[0];
  if (!choice) return null;

  const content = choice.message?.content;
  if (typeof content === "string") {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text ?? ""))
      .join("")
      .trim();
  }

  return typeof content?.text === "string"
    ? content.text.trim()
    : null;
};

export const groqClient = {
  generate: async ({ prompt, systemPrompt = "" }) => {
    const messages = [];
    if (systemPrompt) {
      messages.push({ role: "system", content: systemPrompt.trim() });
    }
    messages.push({ role: "user", content: prompt });

    try {
      const groqClient = getGroqClientInstance();
      const response = await groqClient.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages,
        temperature: 0.2,
        max_tokens: 512,
      });

      const text = extractTextFromResponse(response);
      if (!text) {
        console.error("Groq raw response:", JSON.stringify(response, null, 2));
        throw new Error("No response text from Groq");
      }

      return text;
    } catch (error) {
      console.error("Groq API error:", error);
      const message =
        error?.message ||
        (error?.response?.data?.error?.message ?? "Unknown Groq error");
      throw new Error(`Groq request failed: ${message}`);
    }
  },
};

