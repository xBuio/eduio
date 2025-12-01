import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { MarkdownWithVocab } from './MarkdownWithVocab';

// Instruction tailored for text chat
const CHAT_INSTRUCTION = `
You are a helpful and encouraging ODTÜ (Middle East Technical University) English Professor.
The student is taking the SPAN 2 course (Pre-Intermediate/Intermediate).
Answer their questions about grammar, vocabulary, or the syllabus clearly.
Use markdown for formatting. 
If they ask for examples, use the vocabulary from their course list if possible.
Keep the tone academic but accessible.
`;

interface Message {
    id: string;
    role: 'user' | 'model';
    text: string;
}

const ChatBot: React.FC = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: 'welcome', role: 'model', text: "Hello! I'm your AI Professor. How can I help you with your studies today?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [chatSession, setChatSession] = useState<any>(null);

    // Initialize chat session once
    useEffect(() => {
        const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: CHAT_INSTRUCTION,
            }
        });
        setChatSession(chat);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || !chatSession || isLoading) return;

        const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Optimistic update for UI
            const modelMsgId = (Date.now() + 1).toString();
            setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '' }]);

            const result = await chatSession.sendMessageStream({ message: userMsg.text });

            let fullText = '';
            for await (const chunk of result) {
                const c = chunk as GenerateContentResponse;
                const text = c.text;
                if (text) {
                    fullText += text;
                    setMessages(prev => prev.map(msg =>
                        msg.id === modelMsgId ? { ...msg, text: fullText } : msg
                    ));
                }
            }
        } catch (err) {
            console.error(err);
            setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "I'm sorry, I encountered an error. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-gray-800">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl p-5 shadow-sm ${msg.role === 'user'
                                ? 'bg-indigo-600 text-white rounded-br-none'
                                : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-none border border-gray-100 dark:border-gray-600 shadow-md'
                                }`}
                        >
                            <div className={`prose max-w-none ${msg.role === 'user'
                                ? 'prose-sm prose-invert'
                                : 'prose-slate dark:prose-invert text-[16px] leading-7 text-gray-700 dark:text-gray-200'
                                }`}>
                                <MarkdownWithVocab>{msg.text}</MarkdownWithVocab>
                            </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-bl-none p-4 flex gap-1 items-center border border-gray-100 dark:border-gray-600 shadow-md">
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <div className="relative flex items-center">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about grammar, vocabulary, or the syllabus..."
                        className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl pl-4 pr-14 py-3 outline-none focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 dark:focus:ring-indigo-400 resize-none h-[52px] max-h-32 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all font-medium"
                        style={{ minHeight: '52px' }}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2 p-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors shadow-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                    </button>
                </div>
                <div className="text-center mt-2">
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">AI can make mistakes. Check important info.</p>
                </div>
            </div>
        </div>
    );
};

export default ChatBot;