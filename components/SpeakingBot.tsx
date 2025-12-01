
import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import LivingOrb from '../src/components/visuals/LivingOrb';

// Redefining here to ensure independence if service changes
const SCENARIOS = [
  {
    id: 'general',
    name: 'General Chat',
    prompt: 'You are a friendly but rigorous ODTÜ English Professor. You are having a spoken conversation with a student from the ENG 101 course. Your goal is to help them practice speaking fluency and confidence.'
  },
  {
    id: 'cafe',
    name: 'Ordering at a Cafe',
    prompt: 'Roleplay: You are a barista at a busy campus cafe at ODTÜ. The student is a customer ordering food/drinks. Be polite but ask follow-up questions (size, milk type, etc.).'
  },
  {
    id: 'interview',
    name: 'Job Interview',
    prompt: 'Roleplay: You are an interviewer for an internship position. Ask the student about their skills, strengths, and why they want this job. Keep it professional.'
  },
  {
    id: 'office',
    name: 'Professor Office Hours',
    prompt: 'Roleplay: You are a professor during office hours. The student is asking for an extension on an assignment or help with a topic. Be strict but fair.'
  }
];

const BASE_INSTRUCTION = `
Keep your responses concise (1-3 sentences maximum) to allow the student to speak more.
Correct major pronunciation or grammar errors gently, but prioritize the flow of conversation.
Speak clearly and at a moderate pace.
`;

// --- Audio Helpers ---

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const SpeakingBot: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false); // Model is speaking
  const [audioLevel, setAudioLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0]);

  const nextStartTime = useRef<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null); // To hold the active session
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const animationFrameRef = useRef<number | null>(null);

  const cleanup = () => {
    if (sessionRef.current) {
      sessionRef.current = null;
    }

    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setIsConnected(false);
    setIsSpeaking(false);
    setAudioLevel(0);
  };

  useEffect(() => {
    return () => cleanup();
  }, []);

  const connect = async () => {
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

      // ... Audio Context Setup ...
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      inputAudioContextRef.current = inputCtx;
      audioContextRef.current = outputCtx;
      nextStartTime.current = 0;

      const outputNode = outputCtx.createGain();
      outputNode.connect(outputCtx.destination);

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = inputCtx.createMediaStreamSource(stream);
      const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);

      // Connect Live API
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            // ... existing onopen ...
            setIsConnected(true);
            console.log("Connected to Gemini Live");

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              let sum = 0;
              for (let i = 0; i < inputData.length; i++) sum += inputData[i] * inputData[i];
              const rms = Math.sqrt(sum / inputData.length);
              setAudioLevel(prev => Math.max(prev * 0.9, rms * 5));

              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const b64Data = encode(new Uint8Array(int16.buffer));

              sessionPromise.then((session) => {
                session.sendRealtimeInput({
                  media: {
                    mimeType: 'audio/pcm;rate=16000',
                    data: b64Data
                  }
                });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // ... existing onmessage ...
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              setIsSpeaking(true);
              nextStartTime.current = Math.max(nextStartTime.current, outputCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outputCtx, 24000, 1);
              const sourceNode = outputCtx.createBufferSource();
              sourceNode.buffer = audioBuffer;
              sourceNode.connect(outputNode);
              sourceNode.addEventListener('ended', () => {
                sourcesRef.current.delete(sourceNode);
                if (sourcesRef.current.size === 0) setIsSpeaking(false);
              });
              sourceNode.start(nextStartTime.current);
              nextStartTime.current += audioBuffer.duration;
              sourcesRef.current.add(sourceNode);
            }
            const interrupted = message.serverContent?.interrupted;
            if (interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTime.current = 0;
              setIsSpeaking(false);
            }
          },
          onclose: () => {
            console.log("Connection closed");
            setIsConnected(false);
          },
          onerror: (err) => {
            console.error("Gemini Live Error:", err);
            setError("Connection error. Please try again.");
            cleanup();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: selectedScenario.prompt + BASE_INSTRUCTION
        }
      });

      sessionRef.current = sessionPromise;

    } catch (err) {
      console.error(err);
      setError("Failed to access microphone or connect.");
      cleanup();
    }
  };



  return (
    <div className="flex flex-col items-center justify-center h-full relative overflow-hidden bg-[#0A0D14] rounded-2xl p-6 text-white shadow-2xl ring-1 ring-white/5">
      {/* Background Animation - Soft, Ethereal, Modern */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        {/* Top Left - Soft Blue */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        {/* Top Right - Soft Violet */}
        <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] bg-violet-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse animation-delay-2000" style={{ animationDuration: '10s' }}></div>
        {/* Bottom Center - Soft Teal/Emerald */}
        <div className="absolute bottom-[-20%] left-1/2 transform -translate-x-1/2 w-[600px] h-[400px] bg-teal-500/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse animation-delay-4000" style={{ animationDuration: '12s' }}></div>
      </div>

      {/* Content */}
      <div className="z-10 flex flex-col items-center justify-center w-full h-full relative">

        <h2 className="absolute top-8 text-2xl font-light tracking-wider text-white/90 z-20">
          {isConnected ? (isSpeaking ? "Professor is Speaking..." : "Listening...") : "Conversational Practice"}
        </h2>

        {!isConnected && (
          <div className="absolute top-24 z-20 flex flex-wrap justify-center gap-2 max-w-lg">
            {SCENARIOS.map(s => (
              <button
                key={s.id}
                onClick={() => setSelectedScenario(s)}
                className={`px-4 py-2 rounded-full text-sm transition-all border ${selectedScenario.id === s.id
                  ? 'bg-white text-black font-semibold border-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border-white/10'
                  }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}

        {/* Visualizer Orb Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-[500px] h-[500px] absolute">
            <LivingOrb audioLevel={audioLevel} />
          </div>

          {/* Controls Overlay */}
          <div className="z-30 mt-[340px]"> {/* Push button down slightly to center visually with orb */}
            {!isConnected ? (
              <button
                onClick={connect}
                className="group relative px-8 py-3.5 bg-white/10 backdrop-blur-md text-white rounded-full font-semibold text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] overflow-hidden border border-white/20 hover:bg-white/20"
              >
                <span className="relative flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                  Start Session
                </span>
              </button>
            ) : (
              <button
                onClick={cleanup}
                className="px-8 py-3.5 bg-red-500/20 text-red-200 hover:text-white hover:bg-red-500/40 rounded-full font-medium text-base transition-all border border-red-500/30 backdrop-blur-md shadow-lg"
              >
                End Session
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="absolute bottom-8 p-3 bg-red-900/20 border border-red-500/20 rounded-lg text-xs text-red-200/80 z-20">
            {error}
          </div>
        )}

        <p className="absolute bottom-4 text-white/20 text-xs font-light tracking-widest uppercase z-20">
          Powered by Gemini 2.5 Live
        </p>
      </div>
    </div>
  );
};

export default SpeakingBot;
