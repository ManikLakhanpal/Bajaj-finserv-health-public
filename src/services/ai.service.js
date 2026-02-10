import { ChatOpenAI } from "@langchain/openai";
// import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import config from "../config/env.config.js";
import logger from "../utils/logger.js";

// Initialize the LangChain OpenAI model
let model = null;

const initializeAI = () => {
  if (!config.openAiApiKey) {
    logger.warn(
      "OpenAI API key not configured. AI service will not be available."
    );
    return false;
  }
  // if (!config.geminiApiKey) {
  //   logger.warn('Gemini API key not configured. AI service will not be available.');
  //   return false;
  // }

  try {
    model = new ChatOpenAI({
      apiKey: config.openAiApiKey,
      modelName: "gpt-3.5-turbo",
      temperature: 0.1,
      maxTokens: 50,
    });

    // model = new ChatGoogleGenerativeAI({
    //   apiKey: config.geminiApiKey,
    //   modelName: "gemini-pro",
    //   temperature: 0.1,
    //   maxOutputTokens: 50,
    // });
    logger.info("OpenAI ChatGPT initialized successfully via LangChain");
    return true;
  } catch (error) {
    logger.error(`Failed to initialize OpenAI ChatGPT: ${error.message}`);
    return false;
  }
};
// ==================================================================

/**
 * Ask a question to the AI and get a single-word response
 * @param {string} question - The question to ask
 * @returns {Promise<string>} Single-word answer
 */
const askQuestion = async (question) => {
  try {
    if (
      !question ||
      typeof question !== "string" ||
      question.trim().length === 0
    ) {
      throw new Error("Question must be a non-empty string");
    }

    if (!model) {
      const initialized = initializeAI();
      if (!initialized) {
        throw new Error(
          "AI service is not configured. Please set OPENAI_API_KEY."
        );
      }
    }

    // Prompt engineering to get a single-word response
    const prompt = `Answer the following question with a single word or very brief response (maximum 3 words). Do not provide explanations or additional context.\n\nQuestion: ${question}`;

    logger.debug(`Sending question to ChatGPT via LangChain: ${question}`);

    const response = await model.invoke(prompt);
    const text = response.content.trim();

    // Extract first word or phrase (max 50 chars to be safe)
    const answer = text.split(/\s+/).slice(0, 3).join(" ").substring(0, 50);

    logger.debug(`ChatGPT response received via LangChain: ${answer}`);
    return answer;
  } catch (error) {
    logger.error(`Error in askQuestion: ${error.message}`);

    // Provide more specific error messages
    if (
      error.message.includes("API key") ||
      error.message.includes("apiKey") ||
      error.message.includes("Incorrect API key")
    ) {
      throw new Error(
        "AI service authentication failed. Please check your API key."
      );
    } else if (
      error.message.includes("quota") ||
      error.message.includes("limit") ||
      error.message.includes("rate limit")
    ) {
      throw new Error("AI service quota exceeded. Please try again later.");
    } else if (
      error.message.includes("network") ||
      error.message.includes("ECONNREFUSED")
    ) {
      throw new Error(
        "AI service is temporarily unavailable. Please try again later."
      );
    }

    throw new Error("AI service encountered an error. Please try again later.");
  }
};

export { askQuestion, initializeAI };
