
import { GoogleGenAI, Type } from "@google/genai";
import { MealTime, RecipeResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRecipes = async (ingredients: string[], mealTime: MealTime): Promise<RecipeResponse> => {
  const prompt = `
    다음 재료들을 활용하여 ${mealTime} 식사에 적합한 요리 레시피 3가지를 제안해줘.
    재료: ${ingredients.join(', ')}

    조건:
    1. 사용자가 제공한 재료를 최대한 활용할 것.
    2. 추가로 필요한 기본적인 조미료나 부재료는 포함해도 좋음.
    3. 각 레시피는 제목, 설명, 예상 소요 시간, 필요 재료 리스트, 단계별 조리법을 포함해야 함.
    4. 한국어로 응답할 것.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  prepTime: { type: Type.STRING },
                  ingredients: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  instructions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  calories: { type: Type.STRING }
                },
                required: ["id", "title", "description", "prepTime", "ingredients", "instructions"]
              }
            }
          },
          required: ["recipes"]
        }
      }
    });

    const jsonStr = response.text || '{"recipes": []}';
    return JSON.parse(jsonStr) as RecipeResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("레시피를 생성하는 중 오류가 발생했습니다.");
  }
};
