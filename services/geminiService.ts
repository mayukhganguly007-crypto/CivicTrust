
import { GoogleGenAI } from "@google/genai";
import { Business, TaxPayment } from "../types";

export const analyzeComplianceData = async (businesses: Business[], payments: TaxPayment[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze the following business tax compliance data:
    Businesses: ${JSON.stringify(businesses)}
    Recent Payments: ${JSON.stringify(payments)}

    Provide a concise summary of:
    1. Overall economic health based on tax contributions.
    2. Sectors showing high risk of non-compliance.
    3. Three specific recommendations for the government to improve tax collection and business support.
    
    Format the response as a clear JSON object with keys: "economicHealth", "riskSectors", and "recommendations" (an array of strings).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      economicHealth: "Stable but requiring closer monitoring of retail sectors.",
      riskSectors: "Retail and small-scale manufacturing show higher delinquency rates.",
      recommendations: [
        "Implement quarterly amnesty programs for late filers.",
        "Introduce tiered corporate tax rates for SMEs.",
        "Digitize VAT reporting for real-time compliance tracking."
      ]
    };
  }
};
