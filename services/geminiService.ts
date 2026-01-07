
import { GoogleGenAI, Type, Part } from "@google/genai";
import { VideoIdea, VideoDuration, AspectRatio, GenerationMode, LessonCategory, ProductionStep } from "../types";

export async function generateVideoIdea(
  complexity: number, 
  slowness: number,
  duration: VideoDuration,
  aspectRatio: AspectRatio,
  mode: GenerationMode,
  category: LessonCategory,
  characterImage?: string,
  userCustomIdea?: string
): Promise<VideoIdea> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const parts: Part[] = [
    { text: `CORE IDEA: Create a ${category} lesson. Difficulty: ${complexity}/10. Context: ${userCustomIdea || "Educational Studio"}.` }
  ];

  if (mode === 'OFFICIAL' && characterImage) {
    const data = characterImage.includes(',') ? characterImage.split(',')[1] : characterImage;
    parts.push({ inlineData: { mimeType: "image/png", data: data } });
  }

  const systemInstruction = `You are an expert Creative Director. 
    Design a short, logical educational video script. 
    Focus on simple physical interactions that look great in 3D.
    Return strictly JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          arabicTitle: { type: Type.STRING },
          englishTitle: { type: Type.STRING },
          arabicDescription: { type: Type.STRING },
          fullEnglishScript: { type: Type.STRING },
          fullArabicScript: { type: Type.STRING },
          productionTimeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timestamp: { type: Type.STRING },
                characterAction: { type: Type.STRING },
                environmentalFocus: { type: Type.STRING },
                dialogueSync: { type: Type.STRING },
                technicalNote: { type: Type.STRING }
              },
              required: ["timestamp", "characterAction", "environmentalFocus", "dialogueSync", "technicalNote"]
            }
          },
          qualityReport: {
            type: Type.OBJECT,
            properties: {
              anatomicalConsistency: { type: Type.STRING },
              environmentalLogic: { type: Type.STRING },
              educationalClarity: { type: Type.STRING }
            },
            required: ["anatomicalConsistency", "environmentalLogic", "educationalClarity"]
          },
          imagePrompt: { type: Type.STRING }
        },
        required: ["arabicTitle", "englishTitle", "arabicDescription", "fullEnglishScript", "fullArabicScript", "productionTimeline", "qualityReport", "imagePrompt"]
      },
      systemInstruction: systemInstruction
    }
  });

  const text = response.text;
  if (!text) throw new Error("Production Engine Failed");
  
  const idea = JSON.parse(text) as VideoIdea;
  return { ...idea, complexity, slowness, duration, aspectRatio, mode, category, animationPrompt: "" };
}

export async function generateStartingFrame(
  prompt: string, 
  aspectRatio: AspectRatio,
  mode: GenerationMode,
  characterImage?: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const parts: Part[] = [];
  
  const visualBase = `3D Pixar-style master frame, 8k, cinematic lighting. Detailed studio environment.`;

  if (mode === 'OFFICIAL' && characterImage) {
    const data = characterImage.includes(',') ? characterImage.split(',')[1] : characterImage;
    parts.push({ inlineData: { mimeType: "image/png", data: data } });
    parts.push({ text: `MASTER FRAME: ${prompt}. ${visualBase} The character must look exactly like the one in the uploaded image.` });
  } else {
    parts.push({ text: `Master 3D Frame: ${prompt}. ${visualBase}` });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts },
    config: { imageConfig: { aspectRatio: aspectRatio } }
  });

  const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (part?.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  throw new Error("Visual framework failed.");
}

export async function analyzeImageForAnimation(
  base64Image: string, 
  script: string,
  timeline: ProductionStep[],
  duration: number,
  aspectRatio: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imageData = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;
  
  const interactionSummary = timeline.map((t) => `${t.characterAction} while speaking his line "${t.dialogueSync}"`).join(". Then, ");

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: {
      parts: [
        { inlineData: { mimeType: "image/png", data: imageData } },
        { text: `I have a static image of a 3D character (provided). I want to create an Image-to-Video animation prompt.
          
          THE ACTION SEQUENCE: ${interactionSummary}.
          
          TASK: Write a natural, highly descriptive paragraph in English that explains how the character in the image moves, interacts with their environment, and speaks. 
          
          REQUIREMENTS:
          1. Start by acknowledging the image: "Based on the image, the character..."
          2. Describe the physical movements smoothly from start to finish.
          3. Mention the specific dialogue they are saying.
          4. Ensure the lighting and style remain consistent with the original 3D image.
          5. Total length should be under 500 characters but feel like a rich story.
          6. Do NOT use headers like 'Objective' or 'Technical'. Just a single natural paragraph.` }
      ]
    }
  });

  let prompt = response.text?.trim() || "Prompt generation failed.";
  return prompt.length > 500 ? prompt.substring(0, 497) + "..." : prompt;
}
