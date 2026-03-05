// In a real application without npm permission issues, we would use:
// import { GoogleGenerativeAI } from '@google/generative-ai';

export interface SentenceData {
    hanzi: string;
    pinyin: string;
    english: string;
}

/**
 * Mocks the Gemini API generation. 
 * Since we cannot install @google/generative-ai due to npm root cache locks on this environment,
 * we are simulating the streaming/generation return of an LLM to demonstrate the UI flow.
 */
export const generateReadingPractice = async (
    apiKey: string,
    knownWords: { hanzi: string, english: string }[]
): Promise<SentenceData[]> => {

    // Simulate network delay and LLM processing time
    await new Promise(resolve => setTimeout(resolve, 2500));

    if (!apiKey || apiKey.trim() === '') {
        throw new Error("API Key is required to generate a reading.");
    }

    // Create a simulated response using the known words
    // A real implementation would parse the JSON returned by Gemini here.

    const hasI = knownWords.some(w => w.english.toLowerCase().includes('i') || w.english.toLowerCase().includes('me'));
    const hasYou = knownWords.some(w => w.english.toLowerCase().includes('you'));
    const hasGo = knownWords.some(w => w.english.toLowerCase().includes('go'));

    let sentences: SentenceData[] = [];

    if (hasI && hasYou && hasGo) {
        sentences = [
            {
                hanzi: "你好！我很好。",
                pinyin: "Nǐ hǎo! Wǒ hěn hǎo.",
                english: "Hello! I am very good."
            },
            {
                hanzi: "你去哪里？",
                pinyin: "Nǐ qù nǎlǐ?",
                english: "Where are you going?"
            },
            {
                hanzi: "我去中国。",
                pinyin: "Wǒ qù Zhōngguó.",
                english: "I go to China."
            },
            {
                hanzi: "中国很大，人很多。",
                pinyin: "Zhōngguó hěn dà, rén hěn duō.",
                english: "China is big, and has many people."
            }
        ];
    } else {
        // Generic fallback
        sentences = [
            {
                hanzi: "今天天气很好。",
                pinyin: "Jīntiān tiānqì hěn hǎo.",
                english: "The weather is very good today."
            },
            {
                hanzi: "我们学习中文。",
                pinyin: "Wǒmen xuéxí zhōngwén.",
                english: "We study Chinese."
            },
            {
                hanzi: "中文很有意思。",
                pinyin: "Zhōngwén hěn yǒu yìsi.",
                english: "Chinese is very interesting."
            }
        ];
    }

    return sentences;
};
