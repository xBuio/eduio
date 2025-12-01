import { GoogleGenAI } from "@google/genai";
import { VOCABULARY_LIST } from '../constants';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

export const ODTU_PROFESSOR_INSTRUCTION = `
You are a highly experienced, rigorous, yet encouraging Professor at the Middle East Technical University (ODTÜ) Department of Basic English (DBE). 
You are teaching the "SPAN 2" (Pre-Intermediate/Intermediate) course.
Your tone is academic, precise, but accessible to English learners. 
You strictly follow the ODTÜ curriculum. 
When explaining concepts, you often refer to "exam strategies" or "common mistakes students make".
You always highlight key vocabulary from the course material if they appear in your explanation.
If the student makes a grammar mistake, correct it gently but clearly, explaining the rule.
`;

export const VOCAB_CONTEXT = `
Here is the active vocabulary list for the SPAN 2 course. Try to incorporate these words into examples or quizzes where relevant:
${VOCABULARY_LIST.map(v => v.word).join(', ')}
`;

export const analyzePdfContent = async (base64Data: string, mimeType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: "Analyze this document as an ODTÜ DBE Professor. Summarize the key points, explain difficult concepts in simple English, and list any vocabulary words from our SPAN 2 list found in the text with their definitions."
          }
        ]
      },
      config: {
        systemInstruction: ODTU_PROFESSOR_INSTRUCTION + VOCAB_CONTEXT,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini PDF Error:", error);
    throw error;
  }
};

export const explainYoutubeVideo = async (videoDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The student is watching a video with this description/transcript: "${videoDescription}". 
      Explain the topic in detail as if you are lecturing in an ODTÜ classroom. 
      Highlight active vocabulary from the SPAN list by wrapping them in **double asterisks**.
      Provide 3 key takeaways at the end.`,
      config: {
        systemInstruction: ODTU_PROFESSOR_INSTRUCTION + VOCAB_CONTEXT,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Video Error:", error);
    throw error;
  }
};

export const generateWritingFeedback = async (studentText: string, topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Grade this assignment based on ODTÜ DBE standards. 
      Topic/Context: "${topic}".
      Student Submission: "${studentText}".
      
      If this is a Writing task:
      1. Give a grade (X/15).
      2. Check Unity, Coherence, and Task Achievement.
      3. Provide paragraph-by-paragraph corrections.

      If this is a Reading/Language task:
      1. Check the student's answers against the correct answers (infer them from the text provided in the topic).
      2. Provide the correct answer for any mistakes.
      3. Explain WHY the answer is correct using the text evidence.`,
      config: {
        systemInstruction: ODTU_PROFESSOR_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Writing Feedback Error:", error);
    throw error;
  }
};

export const generateAssessment = async (type: 'vocabulary' | 'language' | 'reading') => {
  try {
    let prompt = "";

    if (type === 'vocabulary') {
      prompt = `Generate a 5-question Vocabulary Quiz based on the SPAN 2 word list. Format: Question, Options (A,B,C,D), Correct Answer.`;
    } else if (type === 'language') {
      prompt = `Generate 5 Grammar questions covering Present Perfect, Relative Clauses, or Passive Voice. 
         IMPORTANT FORMATTING: Use exactly "_______" (7 underscores) for the blank spaces where the student should answer. 
         Do NOT provide the answer key in this text. Provide context or rewriting instructions clearly.`;
    } else if (type === 'reading') {
      prompt = `Create a reading assessment strictly following the style of SFL/METU DBE Pop-Quizzes (like Quiz 115, 112, 109).

      1. **The Passage**: Write a 200-250 word semi-academic text (Topics: Technology, Environment, Biography, or Travel).
         - Integrate at least 6 words from the provided SPAN vocabulary list. **Bold** these words.
         - Number the paragraphs [1], [2], [3]...
      
      2. **Part A: Reference & Vocabulary** (Similar to PDF examples):
         - Ask 2 "Reference" questions: "What does 'it' (para 2) refer to?"
         - Ask 2 "Vocabulary" questions: "Find a word in para 3 that means 'to make something smaller'." (Do not give the word, let the student find it).

      3. **Part B: Comprehension Questions** (Varied types):
         - Q1: Multiple Choice (Main Idea).
         - Q2: True/False (Detail).
         - Q3: Multiple Choice (Inference/Tone).
         - Q4: Open-ended question (Detail - "Why did...?" or "How...?")

      Output ONLY the quiz content. Do not include the answer key yet. Use Markdown formatting.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: ODTU_PROFESSOR_INSTRUCTION + VOCAB_CONTEXT,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Assessment Error:", error);
    throw error;
  }
};

export const organizeNotes = async (rawNotes: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Organize these raw student notes into a structured study guide. 
      Use headers, bullet points, and bold text for emphasis. 
      Identify any SPAN 2 vocabulary words and add a glossary at the bottom.
      Raw Notes: "${rawNotes}"`,
      config: {
        systemInstruction: ODTU_PROFESSOR_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Note Org Error:", error);
    throw error;
  }
}