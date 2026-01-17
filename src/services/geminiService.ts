// @ts-ignore
import { GoogleGenerativeAI } from '@google/genai';
import type { SearchParams, Warrant } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("VITE_GEMINI_API_KEY is missing via import.meta.env");
}

const genAI = new GoogleGenerativeAI(API_KEY || '');
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    // @ts-ignore - googleSearch might need specific tool config depending on SDK version
    tools: [{ googleSearch: {} }]
});

export async function searchWarrants(params: SearchParams): Promise<Warrant[]> {
    const prompt = `
    Git ve şu kaynakları kullanarak araştırma yap: İş Varant (isvarant.com), İnfo Varant, Ak Yatırım Varant.
    
    Aşağıdaki kriterlere uyan en uygun 10 varantı bul:
    Hisse (Dayanak Varlık): ${params.stock}
    Yön (Tip): ${params.direction}
    Vade Tarihi: ${params.date} tarihine yakın

    Lütfen sonuçları sadece geçerli bir JSON formatında (array of objects) döndür. Başka metin ekleme.
    JSON şeması şöyle olmalı:
    [
      {
        "symbol": "örnek: AKABC",
        "stock": "AKBNK",
        "type": "Alım" veya "Satım",
        "expiry": "GG/AA/YYYY",
        "strikePrice": "0.00",
        "price": "0.00 TL",
        "issuer": "İş Yatırım vb.",
        "leverage": "opsiyonel"
      }
    ]
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const responseText = response.text();

        // Basic JSON cleanup
        const jsonMatch = responseText.match(/\[.*\]/s);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        return [];
    } catch (error) {
        console.error("Gemini AI Search Error:", error);
        throw error;
    }
}
