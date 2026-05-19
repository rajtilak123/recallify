import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');
// Using the latest and greatest model available on your API key
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

/**
 * Safely parses JSON string, removing markdown wrappers if present.
 * @param {string} text - The raw text from Gemini
 * @returns {any} - Parsed JSON or throws error
 */
const parseGeminiJSON = (text) => {
  try {
    let cleanText = text.trim();
    // Remove markdown code block wrappers if Gemini includes them
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.substring(3);
    }
    if (cleanText.endsWith('```')) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }
    return JSON.parse(cleanText.trim());
  } catch (error) {
    console.error('Failed to parse Gemini response as JSON:', text);
    throw new Error('Invalid response format from AI. Please try again.');
  }
};

export const generateStudyMaterial = async (notes, mode) => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error('Gemini API key is missing. Please add it to your .env file.');
  }

  let prompt = '';

  if (mode === 'flashcards') {
    prompt = `
      You are an expert tutor creating study flashcards.
      Analyze the following notes and create a comprehensive set of flashcards.
      
      OUTPUT FORMAT:
      You must return ONLY a raw JSON array of objects. Do not include any other text.
      Each object must have exactly two keys: "question" and "answer".
      Example:
      [
        { "question": "What is X?", "answer": "X is Y." },
        { "question": "Explain Z.", "answer": "Z means W." }
      ]
      
      NOTES TO ANALYZE:
      ${notes}
    `;
  } else if (mode === 'questions') {
    prompt = `
      You are an expert tutor creating revision questions.
      Analyze the following notes and create a set of thought-provoking revision questions and their detailed answers.
      
      OUTPUT FORMAT:
      You must return ONLY a raw JSON array of objects. Do not include any other text.
      Each object must have exactly two keys: "question" and "answer".
      The "answer" should be detailed and formatted clearly with spacing or bullet points if necessary (use standard text/markdown formatting within the string).
      Example:
      [
        { "question": "Describe the process of X.", "answer": "1. Step one.\\n2. Step two.\\n\\nConclusion." }
      ]
      
      NOTES TO ANALYZE:
      ${notes}
    `;
  } else if (mode === 'memory') {
    prompt = `
      You are an expert tutor creating a fill-in-the-blank memory game.
      Analyze the following notes and extract key facts. For each fact, create a sentence where a crucial keyword is replaced with "___" (three underscores).
      Provide the full sentence with the blank, and the missing keyword as the answer.
      
      OUTPUT FORMAT:
      You must return ONLY a raw JSON array of objects. Do not include any other text.
      Each object must have two keys: "sentence" (containing the "___" blank) and "answer" (the missing word).
      Example:
      [
        { "sentence": "The capital of France is ___.", "answer": "Paris" }
      ]
      
      NOTES TO ANALYZE:
      ${notes}
    `;
  }

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return parseGeminiJSON(text);
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(error.message || 'Failed to generate content. Please try again.');
  }
};
