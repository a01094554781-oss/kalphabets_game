import { GoogleGenAI, Type } from "@google/genai";
import { TargetWord, Difficulty, Language } from "../types";

// Helper to check if API key exists
export const hasApiKey = (): boolean => {
  return !!process.env.API_KEY;
};

const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  ko: "Korean",
  es: "Spanish",
  ja: "Japanese"
};

// Generate a random word challenge
export const generateWordChallenge = async (
  difficulty: Difficulty,
  language: Language
): Promise<TargetWord> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const targetLang = LANGUAGE_NAMES[language];
  
  const difficultyPrompt = 
    difficulty === 'easy' ? "a very simple noun (1-2 syllables). Examples: Tree, Sky, Cow, House, Ant." :
    difficulty === 'medium' ? "a common noun or simple verb (2-3 syllables). Examples: Bicycle, Computer, Running, School." :
    "a complex word, idiom, or 4-syllable noun. Examples: Department Store, Encyclopedia, Mischief.";

  const systemInstruction = `You are a playful engine for a game called 'Hangeul Kwaja'. 
  Generate a random Korean word based on difficulty. 
  The response MUST be valid JSON.
  Ensure variety: Choose from animals, food, nature, emotions, objects, or places.`;

  const prompt = `Give me ${difficultyPrompt}.
  It must be suitable for beginners learning Korean.
  
  Return a JSON object with:
  - 'korean': The word in Hangeul.
  - 'meaning': The definition translated into ${targetLang}.
  - 'pronunciation': A Romanized pronunciation guide.
  - 'hint': A playful, short hint in ${targetLang} (max 10 words).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            korean: { type: Type.STRING },
            meaning: { type: Type.STRING },
            pronunciation: { type: Type.STRING },
            hint: { type: Type.STRING }
          },
          required: ["korean", "meaning", "pronunciation", "hint"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as TargetWord;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback word
    return {
      korean: "사과",
      meaning: "Apple",
      pronunciation: "Sa-gwa",
      hint: "A red fruit"
    };
  }
};

export const getEncouragement = async (word: string, language: Language): Promise<string> => {
   if (!process.env.API_KEY) return "Tasty!";

   const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
   const targetLang = LANGUAGE_NAMES[language];

   try {
     const response = await ai.models.generateContent({
       model: "gemini-2.5-flash",
       contents: `The user baked the word "${word}". Give a very short (3-5 words) compliment in ${targetLang} comparing it to a cookie/candy.`,
     });
     return response.text || "Tasty!";
   } catch (e) {
     return "Yummy!";
   }
};
