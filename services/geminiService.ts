import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, BookData } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

// Helper to randomise colors
const BOOK_COLORS = [
  'bg-red-600', 'bg-blue-600', 'bg-green-600', 'bg-yellow-500', 
  'bg-purple-600', 'bg-indigo-600', 'bg-pink-600', 'bg-teal-600', 'bg-amber-700'
];

const getRandomColor = () => BOOK_COLORS[Math.floor(Math.random() * BOOK_COLORS.length)];
const getRandomHeight = () => Math.floor(Math.random() * (96 - 80 + 1) + 80); // h-80 to h-96 equiv

export const generateBooksForLevel = async (difficulty: Difficulty): Promise<BookData[]> => {
  let prompt = "";
  
  switch (difficulty) {
    case Difficulty.EASY:
      prompt = "Generate 5 fictional book titles with unique Dewey Decimal call numbers. Use only whole numbers (e.g., 300, 500, 900). Ensure they are not in order.";
      break;
    case Difficulty.MEDIUM:
      prompt = "Generate 5 fictional book titles with unique Dewey Decimal call numbers. Use 1 decimal place (e.g., 598.1, 598.4). Ensure they are in the same broad category (like 500s or 800s) but scrambled.";
      break;
    case Difficulty.HARD:
      prompt = "Generate 5 fictional book titles with unique Dewey Decimal call numbers. Use 2-3 decimal places and varying numbers. Ensure they are tricky to sort.";
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              author: { type: Type.STRING },
              callNumber: { type: Type.STRING }
            },
            required: ["title", "author", "callNumber"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || "[]");
    
    return rawData.map((book: any, index: number) => ({
      id: `book-${Date.now()}-${index}`,
      title: book.title,
      author: book.author,
      callNumber: book.callNumber,
      color: getRandomColor(),
      height: getRandomHeight()
    }));

  } catch (error) {
    console.error("Error generating books:", error);
    // Fallback data in case of API failure
    return [
      { id: '1', title: 'Space Travel', author: 'A. Astro', callNumber: '629.4', color: 'bg-blue-500', height: 90 },
      { id: '2', title: 'Ocean Life', author: 'B. Fish', callNumber: '577.7', color: 'bg-teal-500', height: 85 },
      { id: '3', title: 'Robots', author: 'C. Bolt', callNumber: '629.8', color: 'bg-red-500', height: 92 },
      { id: '4', title: 'Dinosaurs', author: 'D. Rex', callNumber: '567.9', color: 'bg-green-500', height: 88 },
      { id: '5', title: 'Volcanoes', author: 'E. Lava', callNumber: '551.2', color: 'bg-orange-500', height: 94 },
    ];
  }
};

export const getCharacterFeedback = async (
  isCorrect: boolean, 
  currentOrder: string[], 
  difficulty: Difficulty
): Promise<string> => {
  const prompt = `
    You are "Dewey", a cute, enthusiastic blue bird plushie teaching library skills.
    The user just attempted to sort these books: ${currentOrder.join(', ')}.
    The result was: ${isCorrect ? "CORRECT" : "INCORRECT"}.
    Difficulty: ${difficulty}.
    
    If Correct: Congratulate them warmly with a bird pun. Give a very short fun fact about one of the call numbers.
    If Incorrect: Gently explain the mistake in sorting (Dewey Decimal system rules) and encourage them to try again. Keep it under 2 sentences.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    return response.text || (isCorrect ? "Great job! You're a natural!" : "Oops! Check the numbers carefully.");
  } catch (e) {
    return isCorrect ? "Hoot hoot! Correct!" : "Not quite right, try again!";
  }
};
