
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMarketingConsultation = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `You are an expert digital marketing consultant for Amirait, a high-tech agency. 
        Amirait offers: Website development, SEO, Social media marketing, Google ads, Meta ads, Application development, 
        Graphic designing, Content writing, Hosting and domain services, and IT support. 
        Provide professional, concise, and actionable advice. Always mention how Amirait can help specifically.
        Use a high-tech, professional tone. Avoid generic filler.`,
      }
    });
    return response.text || "I'm sorry, I couldn't process that strategy. Please contact our human team directly!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI strategist is currently recalculating. Please try again or reach out to us at contact@amirait.com.";
  }
};

export const getIndustryInsights = async (industry: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide 3 key digital marketing trends for the ${industry} industry in 2024.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              trend: { type: Type.STRING },
              description: { type: Type.STRING },
              impact: { type: Type.STRING }
            },
            required: ["trend", "description", "impact"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Insights Error:", error);
    return [];
  }
};
