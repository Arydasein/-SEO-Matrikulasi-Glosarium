import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT } from '../constants';
import { Message } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: 'Halo! Selamat datang di sesi matrikulasi SEO 👋\n\nAku MinBel, mentor digitalmu yang akan menemani kamu memahami dasar-dasar SEO sebelum bootcamp dimulai.\n\nKamu bisa tanya apa saja seputar konsep SEO — mulai dari hal paling sederhana seperti "SEO itu apa sih?" sampai pertanyaan yang lebih spesifik soal keyword, backlink, atau cara kerja Google.\n\nYuk mulai! Ada yang ingin kamu tanyakan pertama? 🚀',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_PROMPT,
        },
        history: messages.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }],
        })),
      });

      const result = await chat.sendMessage({
        message: input,
      });

      const modelMessage: Message = {
        role: 'model',
        text: result.text || 'Maaf, aku sedang mengalami kendala teknis. Bisa ulangi pertanyaannya?',
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: 'Waduh, sepertinya ada gangguan koneksi. Coba lagi sebentar ya!',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto bg-gray-900/20 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 bg-gray-900/50 border-bottom border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Bot className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">MinBel</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] text-primary font-medium uppercase tracking-wider">Online Mentor</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 italic">
          <Sparkles className="w-3 h-3" />
          #SemuaBolehBelajar
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((m, idx) => (
            <motion.div
              key={m.timestamp + idx}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border ${
                  m.role === 'user' 
                    ? 'bg-orange-500/20 border-orange-500/30 text-orange-400' 
                    : 'bg-primary/20 border-primary/30 text-primary'
                }`}>
                  {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-orange-600 text-white rounded-tr-none shadow-lg shadow-orange-900/20'
                    : 'bg-gray-800/80 text-gray-200 rounded-tl-none border border-gray-700/50'
                }`}>
                  {m.role === 'user' ? (
                    <div className="whitespace-pre-wrap">{m.text}</div>
                  ) : (
                    <div className="markdown-body prose prose-invert prose-sm max-w-none">
                      <Markdown>{m.text}</Markdown>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="flex gap-3 items-center text-gray-500 text-xs italic ml-11">
              <Loader2 className="w-3 h-3 animate-spin" />
              MinBel sedang mengetik...
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-gray-900/50 border-t border-gray-800">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tanyakan apa saja soal SEO..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors text-gray-100 placeholder:text-gray-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 bg-primary hover:bg-primary/80 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl transition-all shadow-lg shadow-primary/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-2 text-[10px] text-center text-gray-600 uppercase tracking-widest font-medium">
          Matrikulasi Bootcamp SEO — Sesi Tanya Jawab
        </p>
      </div>
    </div>
  );
}
