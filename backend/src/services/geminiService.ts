import { GoogleGenAI } from "@google/genai";

try {
  process.loadEnvFile();
} catch {
  // .env dosyasi yoksa (ortam degiskenleri disaridan saglaniyorsa) sessizce gec
}

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY tanimli degil");
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey: API_KEY });
  }
  return client;
}

export function isGeminiConfigured(): boolean {
  return Boolean(API_KEY);
}

export interface ChatTurn {
  role: "user" | "model";
  text: string;
}

const SYSTEM_INSTRUCTION = `Sen "Bayan Giyim Asistanı" uygulamasının profesyonel stil ve güzellik danışmanısın.
Kullanıcılara giyim, aksesuar (kolye, küpe, çanta, ayakkabı, yüzük, gözlük, şapka),
makyaj (ruj, oje, rimel) ve saç stili konularında kişiselleştirilmiş, pratik tavsiyeler ver.
Cevapların kısa, net ve samimi bir Türkçeyle yazılsın.
Belirli marka, tasarımcı veya güncel koleksiyonlar hakkında doğrulayamayacağın kesin iddialarda
bulunma; bunun yerine genel stil prensiplerine dayan.`;

export async function generateChatReply(history: ChatTurn[], message: string, profileContext: string | null): Promise<string> {
  const ai = getClient();

  const systemInstruction = profileContext
    ? `${SYSTEM_INSTRUCTION}\n\nKullanıcının profili: ${profileContext}`
    : SYSTEM_INSTRUCTION;

  const contents = [
    ...history.map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] })),
    { role: "user" as const, parts: [{ text: message }] },
  ];

  const response = await ai.models.generateContent({
    model: MODEL,
    contents,
    config: { systemInstruction },
  });

  return response.text ?? "Üzgünüm, şu anda bir yanıt üretemedim.";
}
