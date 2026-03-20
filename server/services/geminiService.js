/**
 * Gemini Service
 * Handles all calls to the Google Gemini API
 * The API key is securely stored in environment variables on the server
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const { buildPrompt } = require('../utils/buildPrompt');

// Initialize Gemini client with API key from environment
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates a SWOT report by calling Gemini with structured prompt
 * @param {Object} swotData - The SWOT analysis data from the user
 * @returns {Promise<Object>} - The parsed report JSON from Gemini
 */
async function generateSwotReport(swotData) {
  try {
    // Get the model name from environment or use default
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    
    // Initialize the model with system instruction
    // NOTE: To swap providers later, replace this entire function with a different API call
    // The prompt building and response parsing can stay the same
    const { systemInstruction, userPrompt } = buildPrompt(swotData);
    
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemInstruction
    });

    // Call Gemini API
    // NOTE: If the model changes or the API changes, update only this section
    const response = await model.generateContent(userPrompt);

    // Extract the text response
    const responseText = response.response.text();

    // Parse the JSON response
    const report = parseJsonResponse(responseText);

    return report;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error(`Failed to generate report: ${error.message}`);
  }
}

/**
 * Safely parses JSON response from Gemini
 * Handles cases where the response might contain markdown code fences
 * @param {string} responseText - The raw text response from Gemini
 * @returns {Object} - The parsed JSON object
 */
function parseJsonResponse(responseText) {
  try {
    // Try to parse directly first
    return JSON.parse(responseText);
  } catch (e) {
    // If that fails, try to extract JSON from markdown code fences
    const jsonMatch = responseText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
    if (jsonMatch && jsonMatch[1]) {
      return JSON.parse(jsonMatch[1]);
    }

    // If still no match, try to find JSON object directly
    const objectMatch = responseText.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      return JSON.parse(objectMatch[0]);
    }

    throw new Error('Could not parse JSON from response');
  }
}

module.exports = { generateSwotReport };
