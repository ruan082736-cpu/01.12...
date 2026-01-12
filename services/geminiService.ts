
import { GoogleGenAI, Type } from "@google/genai";
import { MealTime, RecipeResponse } from "../types";

export const generateRecipes = async (ingredients: string[], mealTime: MealTime): Promise<RecipeResponse> => {
  // 호출 시점에 인스턴스를 생성하여 최신 API 키 상태를 반영
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `냉장고에 있는 다음 재료들을 활용하여 ${mealTime} 식사에 적합한 요리 레시피 3가지를 제안해줘.
    보유 재료: ${ingredients.join(', ')}
    
    사용자가 가진 재료를 주재료로 사용하고, 기본적인 양념(소금, 설탕, 간장 등)은 있다고 가정해.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "당신은 냉장고 파먹기 전문 셰프입니다. 사용자의 재료에 맞춰서 창의적이고 맛있는 레시피를 제안해야 합니다. 모든 응답은 반드시 지정된 JSON 스키마 형식을 엄격히 따라야 하며, JSON 외의 다른 설명이나 텍스트를 포함하지 마세요.",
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

    const text = response.text;
    if (!text) {
      throw new Error("AI가 빈 응답을 반환했습니다.");
    }

    try {
      return JSON.parse(text) as RecipeResponse;
    } catch (parseError) {
      console.error("JSON Parsing Error:", text);
      throw new Error("레시피 데이터를 읽는 데 실패했습니다.");
    }
  } catch (error: any) {
    console.error("Gemini API Full Error:", error);
    // 구체적인 에러 메시지 전달
    const message = error?.message || "알 수 없는 API 오류가 발생했습니다.";
    throw new Error(message);
  }
};
