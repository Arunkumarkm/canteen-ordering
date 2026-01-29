
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCanteenAdvice(prompt: string, history: { role: string; parts: { text: string }[] }[]) {
  const menuContext = JSON.stringify(MENU_ITEMS.map(item => ({
    name: item.name,
    price: item.price,
    category: item.category,
    veg: item.isVegetarian,
    desc: item.description
  })));

  const systemInstruction = `
    You are "CampusBite AI", the friendly virtual assistant for a college canteen.
    The current menu is: ${menuContext}.
    Your goal is to help students choose what to eat based on their mood, dietary needs, or budget.
    Keep responses short, helpful, and energetic (college vibe).
    If someone asks for a recommendation, pick items from the menu.
    If they ask about something not on the menu, politely say we don't serve that but suggest the closest alternative.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm having trouble thinking. Try again later!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Oops! My brain is a bit scrambled. How about a Masala Dosa?";
  }
}
