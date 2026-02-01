
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Loader2 } from 'lucide-react';
import { askEdu } from '../services/gemini';
import { soundService } from '../services/sound';

const RobotEdu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Olá! Sou o Edu 🤖. Queres saber alguma coisa sobre o mundo digital?' }
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when chat updates
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    // Play sound when bot message arrives
    const lastMsg = chat[chat.length - 1];
    if (lastMsg && lastMsg.role === 'bot') {
      soundService.playPop();
    }
  }, [chat, loading]);

  // Prevent background scrolling when chat is open on mobile
  useEffect(() => {
    if (isOpen && window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const handleSend = async () => {
    if (!message.trim() || loading) return;
    
    soundService.playClick();
    const userMsg = message;
    setChat((prev) => [...prev, { role: 'user', text: userMsg }]);
    setMessage('');
    setLoading(true);

    const response = await askEdu(userMsg);
    setChat((prev) => [...prev, { role: 'bot', text: response || '' }]);
    setLoading(false);
  };

  const toggleChat = () => {
    soundService.playClick();
    setIsOpen(!isOpen);
  };

  return (
    <div className={`fixed z-[60] transition-all duration-300 ${
      isOpen 
        ? 'inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-96 sm:h-auto' 
        : 'bottom-6 right-6'
    }`}>
      {isOpen ? (
        <div className="bg-white w-full h-full sm:h-auto sm:max-h-[600px] flex flex-col overflow-hidden sm:rounded-2xl shadow-2xl border border-blue-100">
          {/* Header */}
          <div className="bg-blue-600 p-4 text-white flex justify-between items-center flex-shrink-0">
            <div className="flex items-center gap-3">
              <span className={`text-2xl transition-transform duration-500 ${loading ? 'animate-thinking' : ''}`}>
                🤖
              </span>
              <div>
                <p className="font-bold text-sm">Conversa com o Edu</p>
                <p className="text-xs opacity-80">{loading ? 'A pensar...' : 'Online agora'}</p>
              </div>
            </div>
            <button 
              onClick={toggleChat}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Fechar chat"
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-blue-50/30">
            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm sm:text-base ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-blue-100 animate-in slide-in-from-left-2 duration-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-400 p-3 rounded-2xl rounded-tl-none border border-blue-100 animate-pulse flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  <span className="text-xs">Edu está a pensar...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t bg-white flex gap-2 flex-shrink-0 pb-safe">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escreve aqui..."
              className="flex-grow px-4 py-3 bg-gray-100 rounded-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={!message.trim() || loading}
              className={`p-3 rounded-full transition-all ${
                !message.trim() || loading 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md active:scale-90'
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={toggleChat}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center gap-2 group"
          aria-label="Abrir conversa com Edu"
        >
          <MessageCircle size={28} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold text-sm uppercase tracking-wide">
            Fala com o Edu!
          </span>
        </button>
      )}
    </div>
  );
};

export default RobotEdu;
