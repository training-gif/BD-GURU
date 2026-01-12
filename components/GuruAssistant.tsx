
import React, { useState, useRef, useEffect } from 'react';
import { UserRole, ChatMessage } from '../types';
import { getGuruAdvice } from '../geminiService';
import { Send, User, Loader2, Minimize2, MessageSquare, Sparkles } from 'lucide-react';

interface GuruAssistantProps {
  role: UserRole;
}

const GuruAssistant: React.FC<GuruAssistantProps> = ({ role }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getGuruAdvice(role, input);
    const modelMessage: ChatMessage = { role: 'model', text: response };
    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-10 w-24 h-24 bg-white text-brand rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.3)] flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-50 border-4 border-white p-1 overflow-hidden group"
      >
        <MessageSquare className="w-10 h-10 text-brand transition-transform duration-500 group-hover:scale-125" />
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand text-white text-[10px] font-black rounded-full border-4 border-white flex items-center justify-center animate-pulse">
          1
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-10 right-10 w-96 md:w-[450px] h-[650px] bg-white rounded-[60px] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border-8 border-white flex flex-col z-50 overflow-hidden animate-in slide-in-from-bottom-12 fade-in duration-500">
      {/* Header */}
      <div className="p-8 bg-brand text-white flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden p-1">
            <Sparkles className="w-8 h-8 text-brand" />
          </div>
          <div>
            <span className="font-black text-2xl uppercase tracking-tighter block leading-none italic">BD Guru AI</span>
            <span className="text-[10px] font-black opacity-60 uppercase tracking-widest mt-1 block italic">Training Intelligence</span>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all">
          <Minimize2 className="w-6 h-6" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50">
        {messages.length === 0 && (
          <div className="text-center py-20 text-slate-400 space-y-6">
            <div className="w-32 h-32 bg-white border-4 border-brand/10 rounded-full flex items-center justify-center mx-auto shadow-2xl overflow-hidden p-2">
               <MessageSquare className="w-16 h-16 text-brand animate-pulse" />
            </div>
            <p className="text-xl font-black text-slate-800 uppercase tracking-tighter opacity-80 italic">Welcome, {role}!</p>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">How can I assist your growth today?</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg overflow-hidden border-2 ${m.role === 'user' ? 'bg-brand text-white border-brand' : 'bg-white border-brand/20 p-1'}`}>
                {m.role === 'user' ? (
                  <User className="w-6 h-6" />
                ) : (
                  <Sparkles className="w-6 h-6 text-brand" />
                )}
              </div>
              <div className={`p-6 rounded-[35px] text-lg font-black leading-tight shadow-sm italic ${m.role === 'user' ? 'bg-brand text-white rounded-tr-none' : 'bg-white border-2 border-slate-100 text-slate-800 rounded-tl-none'}`}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 items-center bg-white border-2 border-slate-100 shadow-xl p-6 rounded-[35px] rounded-tl-none">
              <Loader2 className="w-6 h-6 animate-spin text-brand" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest italic">Generating Intelligence...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-8 border-t-4 border-slate-50 bg-white flex gap-5">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask BD Guru..."
          className="flex-1 bg-slate-50 border-4 border-transparent rounded-[35px] px-8 py-5 text-xl font-black focus:border-brand transition-all outline-none text-slate-800 placeholder:text-slate-300 italic"
        />
        <button 
          type="submit" 
          disabled={isLoading || !input.trim()}
          className="w-20 h-20 bg-brand text-white rounded-[35px] flex items-center justify-center hover:shadow-[0_20px_40px_rgba(228,119,7,0.4)] transition-all disabled:opacity-50 active:scale-90"
        >
          <Send className="w-8 h-8" />
        </button>
      </form>
    </div>
  );
};

export default GuruAssistant;
