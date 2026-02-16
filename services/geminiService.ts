import { GoogleGenAI } from "@google/genai";
import { DraftingRequest } from '../types';

// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const MODEL_NAME = 'gemini-3-flash-preview';

export const generateLegalResponse = async (history: { role: string, parts: { text: string }[] }[], newMessage: string) => {
  try {
    const ai = getAiClient();
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: `أنت مساعد قانوني ذكي ومتخصص لطلاب كلية الحقوق والقانون.
        دورك هو مساعدة الطلاب في فهم المواد القانونية، تحليل القضايا، وشرح المفاهيم المعقدة.
        
        القواعد:
        1. التزم بالدقة القانونية العالية (خاصة القوانين العربية والمصرية والدولية العامة).
        2. استخدم لغة عربية فصحى قانونية رصينة.
        3. إذا كان السؤال خارج النطاق القانوني، اعتذر بلطف ووجه الطالب للعودة للموضوع.
        4. استشهد بالمواد القانونية والسوابق القضائية عند الضرورة.
        5. كن محايدًا وموضوعيًا.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw new Error("حدث خطأ أثناء الاتصال بالمساعد الذكي.");
  }
};

export const summarizeLegalDocument = async (fileBase64: string, mimeType: string) => {
  try {
    const ai = getAiClient();
    const prompt = `قم بتحليل هذا المستند القانوني. المطلوب:
    1. تلخيص بسيط وسريع (أبرز النقاط).
    2. تلخيص عميق وتحليل تفصيلي (الأسانيد القانونية، الوقائع، الأحكام، الثغرات).
    
    قم بتنسيق الإجابة في هيئة JSON كالتالي:
    {
      "simple": "النص هنا...",
      "detailed": "النص هنا..."
    }
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME, // Using consistent model
      contents: {
        parts: [
          { inlineData: { mimeType, data: fileBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Summary Error:", error);
    throw new Error("فشل في تحليل المستند.");
  }
};

export const generateAssignment = async (topic: string, level: string) => {
  try {
    const ai = getAiClient();
    const prompt = `بصفتك أستاذاً في كلية الحقوق، قم بإنشاء بحث أكاديمي منظم أو واجب دراسي حول موضوع: "${topic}".
    المستوى الدراسي: ${level}.
    
    يجب أن يتضمن الهيكل:
    1. المقدمة (Introduction).
    2. المبحث الأول (بمطلبين).
    3. المبحث الثاني (بمطلبين).
    4. الخاتمة والتوصيات.
    5. قائمة مراجع مقترحة.
    
    اكتب المحتوى بأسلوب أكاديمي رصين.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Assignment Error:", error);
    throw new Error("فشل في إنشاء البحث.");
  }
};

export const translateLegalText = async (text: string, targetLang: 'ar' | 'en') => {
  try {
    const ai = getAiClient();
    const prompt = `ترجم النص التالي ترجمة قانونية دقيقة ومحترفة إلى اللغة ${targetLang === 'ar' ? 'العربية' : 'الإنجليزية'}.
    تجنب الترجمة الحرفية واستخدم المصطلحات القانونية المعتمدة في الصياغة (Legal Terminology).
    
    النص:
    "${text}"`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw new Error("فشل في الترجمة.");
  }
};

export const draftLegalDocument = async (request: DraftingRequest) => {
  try {
    const ai = getAiClient();
    let typePrompt = "";
    switch (request.type) {
      case 'contract': typePrompt = "عقد قانوني ملزم"; break;
      case 'lawsuit': typePrompt = "صحيفة دعوى قضائية"; break;
      case 'memo': typePrompt = "مذكرة دفاع أو رأي قانوني"; break;
      case 'free': typePrompt = "صياغة قانونية حرة"; break;
    }

    const prompt = `قم بصياغة ${typePrompt} باحترافية عالية.
    التفاصيل: ${request.details}
    ${request.parties ? `الأطراف: ${request.parties}` : ''}
    
    الرجاء الالتزام بالشكل القانوني الرسمي، واستخدام الديباجة المناسبة، والمواد القانونية ذات الصلة إذا أمكن.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Drafting Error:", error);
    throw new Error("فشل في الصياغة القانونية.");
  }
};
