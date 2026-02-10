const config = {
  port: process.env.PORT || 3000,
  geminiApiKey: process.env.GEMINI_API_KEY,
  openAiApiKey: process.env.OPENAI_API_KEY,
  officialEmail: process.env.OFFICIAL_EMAIL || 'manik2142.be23@chitkara.edu.in',
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Validation limits
  limits: {
    maxArrayLength: 1000,
    maxFibonacci: 100,
    maxAIQuestionLength: 500,
  }
};

// Validate required environment variables
if (!config.openAiApiKey) {
  console.warn('⚠️  WARNING: OPENAI_API_KEY is not set. AI functionality will not work.');
}
// if (!config.geminiApiKey) {
//   console.warn('⚠️  WARNING: GEMINI_API_KEY is not set. AI functionality will not work.');
// }

export default config;
