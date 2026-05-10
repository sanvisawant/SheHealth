import { useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Send, Heart, Bot, User, Sparkles, Mic } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY || "");

// Note: Ensure your model name is correct (e.g., "gemini-1.5-flash")
const model = genAI.getGenerativeModel({
  model: "gemini-3.1-flash-lite-preview",
});

const suggestedQuestions = [
  "What are signs of breast cancer?",
  "Tell me about PCOS symptoms",
  "How to prevent anemia?",
  "Maternal health tips",
  "Menstrual hygiene practices",
  "Nutrition during pregnancy",
];

const Chatbot = () => {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const topic = searchParams.get("topic");
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: topic
        ? t("Hello, I can help you with information about {{topic}}. What would you like to know?", { topic: t(topic) })
        : t("Hello, I am your health assistant. How can I help you today?"),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Refined cleanResponse: Only removes markdown symbols, preserves language-specific punctuation
  const cleanResponse = (text: string) => {
    return text
      .replace(/\*\*/g, "") // Remove bold markdown
      .replace(/#/g, "")    // Remove headers
      .replace(/__/g, "")   // Remove underline
      .replace(/\n{3,}/g, "\n\n") // Normalize excessive spacing
      .trim();
  };

  const fetchAIResponse = async (userPrompt: string) => {
    if (!API_KEY) {
      return t("API key missing. Please check your environment configuration.");
    }

    try {
      // Get the current language code (e.g., 'en', 'hi', 'fr')
      const currentLanguage = i18n.language || "en";

      const systemPrompt = `
        You are a friendly women's health assistant. 
        IMPORTANT: You must respond entirely in the language associated with this code: ${currentLanguage}.
        Respond naturally like a friendly chat conversation.
        Do not use bullet points.
        Do not use special symbols like stars or hashtags.
        Do not use markdown formatting.
        Keep language simple, empathetic, and clear.
        At the very end of your response, include a short sentence in ${currentLanguage} stating that this information is for educational purposes and not medical advice.
      `;

      const result = await model.generateContent([systemPrompt, userPrompt]);
      const response = await result.response;
      const rawText = response.text();

      return cleanResponse(rawText);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      return t("I am having trouble connecting right now. Please try again later.");
    }
  };

  const startListening = () => {
  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition not supported in this browser");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = language;
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.start();
  setIsListening(true);

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    setIsListening(false);
    handleSend(transcript);
  };

  recognition.onerror = () => {
    setIsListening(false);
  };

  recognition.onend = () => {
    setIsListening(false);
  };
};

  const speak = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;

  const voices = speechSynthesis.getVoices();
  const selectedVoice = voices.find((voice) =>
    voice.lang.includes(language.split("-")[0])
  );

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  speechSynthesis.speak(utterance);
};

  const handleSend = async (text?: string) => {
  const messageText = text || input.trim();
  if (!messageText || isLoading) return;

  setInput("");
  setIsLoading(true);

  const userMsg: Message = {
    id: Date.now().toString(),
    role: "user",
    content: messageText,
  };

  setMessages((prev) => [...prev, userMsg]);

  const aiText: string = await fetchAIResponse(messageText);

  const assistantMsg: Message = {
    id: (Date.now() + 1).toString(),
    role: "assistant",
    content: aiText,
  };

  setMessages((prev) => [...prev, assistantMsg]);
  setIsLoading(false);

  speak(aiText);
};

  return (
    <div className="flex flex-col h-screen bg-[#fff9f9]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-3">
          <Link to="/" className="p-1.5 rounded-lg hover:bg-white/15">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Heart className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <h1 className="text-sm font-bold">{t("Health Assistant")}</h1>
            <p className="text-[10px] opacity-75">{t("AI Support")}</p>
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      {/* CHAT AREA */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 max-w-lg mx-auto w-full"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-xl bg-rose-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${msg.role === "user"
                ? "bg-rose-500 text-white rounded-br-md"
                : "bg-white text-gray-700 rounded-bl-md border border-gray-100 shadow-sm"
                }`}
            >
              {msg.content}
            </div>

            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-xl bg-gray-200 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-gray-500" />
              </div>
            )}
          </div>
        ))}

        {/* Loading Animation */}
        {isLoading && (
          <div className="flex gap-2 items-center">
            <div className="w-8 h-8 rounded-xl bg-rose-400 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white border rounded-2xl px-4 py-3 text-sm text-gray-500">
              {t("Typing...")}
            </div>
          </div>
        )}

        {/* Suggested Questions */}
        {messages.length <= 1 && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <p className="text-xs text-gray-400 font-semibold">
                {t("Suggested")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(t(q))}
                  className="px-3 py-1.5 rounded-lg bg-white border text-xs text-gray-600 hover:border-rose-300 hover:text-rose-600 transition-colors"
                >
                  {t(q)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* INPUT */}
      <div className="bg-white border-t p-3 pb-6 md:pb-3">
        <div className="max-w-lg mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2 items-center"
          >
            <div className="flex justify-end mb-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1.5 rounded-lg border bg-gray-50 text-xs"
            >
              <option value="en-IN">English</option>
              <option value="hi-IN">Hindi</option>
              <option value="mr-IN">Marathi</option>
            </select>
          </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("Ask your question...")}
              className="flex-1 bg-gray-50 border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-rose-300 transition-all"
            />
            <button
              type="button"
              onClick={startListening}
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isListening ? "bg-rose-400 animate-pulse" : "bg-gray-200"
              }`}
            >
              <Mic className="w-4 h-4 text-gray-700" />
            </button>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center disabled:opacity-40 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;