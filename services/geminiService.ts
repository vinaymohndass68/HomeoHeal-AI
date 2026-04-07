
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const suggestRemedy = async (symptoms: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Suggest the best homeopathy medicine for these symptoms: ${symptoms}. 
    Please include:
    1. Medicine Name & Common Name
    2. Typical Dosage and Potency (e.g., 30C, 200C)
    3. Key Indications (Why this medicine fits)
    4. General Precautions.`,
    config: {
      systemInstruction: "You are an expert Homeopathic Consultant. Provide accurate, safe, and detailed medicine suggestions based on classical Materia Medica. Always include a clear medical disclaimer.",
      temperature: 0.7,
    },
  });
  return response.text;
};

export const identifyMedicine = async (input: { name?: string; imageData?: string; latLng?: { latitude: number; longitude: number } }) => {
  const ai = getAI();
  const parts: any[] = [];
  
  if (input.imageData) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: input.imageData,
      },
    });
    parts.push({ 
      text: "Perform OCR and Identify this homeopathy medicine from the image. Read the label precisely. Describe the medicine's properties, clinical uses, and typical dosage in detail. Then, help me find where to buy it nearby using Google Maps." 
    });
  } else if (input.name) {
    parts.push({ text: `Provide a highly detailed profile for the homeopathy medicine: ${input.name}. Include common clinical uses, key characteristics (modalities), and standard dosages. Then, locate nearby stores using Google Maps.` });
  } else {
    return { text: "Please provide a medicine name or an image to identify.", sources: [] };
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts },
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: input.latLng,
        },
      },
      systemInstruction: "You are a professional Homeopathy Pharmacist. Your task is to identify medicines (using OCR if an image is provided) and provide comprehensive therapeutic descriptions. Always use Google Maps grounding to find real-world store availability when requested.",
    },
  });

  const sources: any[] = [];
  response.candidates?.[0]?.groundingMetadata?.groundingChunks?.forEach((chunk: any) => {
    if (chunk.maps) {
      sources.push({ title: chunk.maps.title, uri: chunk.maps.uri });
    }
  });

  return {
    text: response.text || "No specific details found for this medicine.",
    sources,
  };
};

export const editImage = async (imageData: string, prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageData,
          },
        },
        { text: prompt },
      ],
    },
  });

  let imageUrl = '';
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  return {
    imageUrl,
    text: response.text || "Image edited successfully."
  };
};
