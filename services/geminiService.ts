import { GoogleGenAI, Type } from "@google/genai";
import { AspectRatio, ImageSize, BikeConfig, Product, RecommendedProduct } from "../types";

/**
 * Chat with the Virtual Mechanic using Gemini 3 Pro with Thinking Budget.
 */
export const chatWithMechanic = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are VeloVista's expert Virtual Mechanic and Sales Assistant. You are helpful, knowledgeable about bikes, and concise. If the user asks technical questions, use your thinking capability to ensure accuracy.",
        thinkingConfig: {
            thinkingBudget: 32768, // Max budget for deep reasoning
        }
      }
    });
    return response.text || "I'm having trouble thinking right now. Please try again.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, my gears are grinding. Please try again later.";
  }
};

/**
 * Generate a Dream Bike image using Gemini 3 Pro Image Preview.
 */
export const generateDreamBike = async (prompt: string, aspectRatio: AspectRatio, size: ImageSize): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: `A photorealistic, premium studio shot of a bicycle: ${prompt}` }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: size,
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image gen error:", error);
    return null;
  }
};

/**
 * Analyze a photo of a bike part using Gemini 3 Pro Preview.
 */
export const analyzePart = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          { text: "Identify this bicycle part. Tell me what it is, its likely function, and compatibility tips. Keep it brief." }
        ]
      }
    });
    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Analysis error:", error);
    return "Error analyzing the part.";
  }
};

/**
 * Edit an existing bike image using Gemini 2.5 Flash Image (Nano Banana).
 */
export const editBikeImage = async (base64Image: string, mimeType: string, instruction: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          { text: instruction }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
       if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image edit error:", error);
    return null;
  }
};

/**
 * Fast Q&A using Flash Lite.
 */
export const quickAnswer = async (query: string): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: query,
            config: {
                systemInstruction: "Answer quickly and concisely about bicycles."
            }
        });
        return response.text || "";
    } catch (e) {
        // Fallback
        return "";
    }
}

/**
 * Generate a specific configuration image using Gemini 2.5 Flash Image.
 * Optimized for speed/quality balance for the configurator.
 */
export const visualizeConfig = async (config: BikeConfig): Promise<string | null> => {
    try {
        const prompt = `A professional product photo of a ${config.color} ${config.type} bicycle. 
        It has ${config.wheels} wheels and a ${config.drivetrain} drivetrain. 
        Accessories included: ${config.accessories.join(', ') || 'none'}. 
        Studio lighting, white background, high detail, side profile view.`;

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image', // Using Flash Image for faster iterations in configurator
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
               // aspectRatio defaults to 1:1 which is good for product square
            }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
        return null;
    } catch (e) {
        console.error("Config visualization failed", e);
        return null;
    }
}

/**
 * Get personalized recommendations based on user history and available products.
 */
export const getPersonalizedRecommendations = async (
    userHistory: string, 
    availableProducts: Product[]
): Promise<RecommendedProduct[]> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `User History: ${userHistory}. 
            Available Inventory: ${JSON.stringify(availableProducts.map(p => ({id: p.id, name: p.name, category: p.category})))}.
            
            Task: Recommend 3 products from the inventory that match the user's history. 
            Also provide a short "matchReason" for each.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            productId: { type: Type.INTEGER, description: "The ID of the product" },
                            matchReason: { type: Type.STRING, description: "Why this product is recommended" }
                        },
                        required: ["productId", "matchReason"]
                    }
                }
            }
        });

        const rawRecs = JSON.parse(response.text || "[]");
        
        // Merge AI reasoning with actual product data
        const recommendedProducts: RecommendedProduct[] = rawRecs.map((rec: any) => {
            const product = availableProducts.find(p => p.id === rec.productId);
            if (!product) return null;
            return { ...product, matchReason: rec.matchReason };
        }).filter((p: any) => p !== null);

        return recommendedProducts;

    } catch (e) {
        console.error("Recommendation engine failed", e);
        return [];
    }
}