
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Send, Loader2, Play, Image as ImageIcon } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import AICard from '../components/AICard';
import { MOCK_CARDS } from '../constants';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '嗨！我是 PickaPay。要去哪裡消費？或者拍張菜單給我，我幫你看看刷哪張卡不會虧錢！'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDemoCard, setShowDemoCard] = useState(false);
  
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (text: string, image?: string) => {
    if (!text.trim() && !image) return;
    const newMessage: ChatMessage = { id: Date.now().toString(), role: 'user', text: text, image: image };
    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsLoading(true);
    try {
      const responseText = await sendMessageToGemini(text || "請幫我分析這張圖片", image);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: '抱歉，連線出了點問題。請確認 API Key 是否正確。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        handleSendMessage("請幫我看看這個場景適合刷哪張卡？注意有沒有地雷（例如 Line Pay 限制或特定樓層）。", base64);
      };
      reader.readAsDataURL(file);
    }
    // Reset value to allow re-uploading the same file if needed
    e.target.value = '';
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] relative">
      {/* Demo Overlay */}
      {showDemoCard && (
        <AICard 
            card={MOCK_CARDS[0]}
            merchantCategory="餐飲通路 (王品牛排)"
            rewardRate={3}
            rewardAmount={105}
            investmentTarget="穩健型債券基金"
            onClose={() => setShowDemoCard(false)}
            onConfirm={() => {
                setShowDemoCard(false);
                setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: '✅ 已確認使用 Cube 卡，預計回饋 $105 將自動投入基金。祝您用餐愉快！' }]);
            }}
        />
      )}

      {/* Glass Header */}
      <div className="px-4 py-4 flex items-center justify-between z-10 backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0">
        <div className="w-16"></div>
        <h1 className="font-bold text-gray-900 drop-shadow-sm text-lg">AI 財務助理</h1>
        <button onClick={() => setShowDemoCard(true)} className="glass-panel text-brand-600 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-white/40 transition-colors shadow-sm">
            <Play size={14} fill="currentColor" />
            Demo
        </button>
      </div>

      {/* Chat Area - Liquid Bubbles */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-6 py-4 shadow-lg backdrop-blur-xl border border-white/20 relative ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-brand-500/90 to-brand-600/90 text-white rounded-[2rem] rounded-br-none' 
                : 'bg-white/60 text-gray-800 rounded-[2rem] rounded-bl-none'
            }`}>
              {msg.image && <img src={msg.image} alt="Upload" className="w-full rounded-2xl mb-3 border border-white/30" />}
              <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="glass-panel px-6 py-4 rounded-[2rem] rounded-bl-none flex items-center gap-3">
                <Loader2 size={18} className="animate-spin text-brand-500" />
                <span className="text-xs text-gray-500 font-bold tracking-wide">AI 正在思考中...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Liquid Input Area */}
      <div className="p-4 border-t border-white/10 bg-white/10 backdrop-blur-xl mb-14">
        <div className="flex items-center gap-2">
          {/* Camera Button (Direct Capture) */}
          <button onClick={() => cameraInputRef.current?.click()} className="p-3.5 text-gray-600 hover:text-brand-600 bg-white/40 hover:bg-white/60 rounded-full shadow-sm border border-white/30 transition-all">
            <Camera size={22} />
          </button>
          
          {/* Gallery Button (File Picker) */}
          <button onClick={() => galleryInputRef.current?.click()} className="p-3.5 text-gray-600 hover:text-brand-600 bg-white/40 hover:bg-white/60 rounded-full shadow-sm border border-white/30 transition-all">
            <ImageIcon size={22} />
          </button>

          <input type="file" accept="image/*" capture="environment" ref={cameraInputRef} className="hidden" onChange={handleImageUpload} />
          <input type="file" accept="image/*" ref={galleryInputRef} className="hidden" onChange={handleImageUpload} />
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="我想買..."
              className="w-full bg-white/40 border border-white/30 rounded-full pl-6 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:bg-white/60 transition-all placeholder-gray-500 shadow-inner text-gray-800 font-medium"
            />
          </div>

          <button 
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() && !isLoading}
            className="p-4 bg-brand-600 text-white rounded-full disabled:opacity-50 disabled:bg-gray-400 shadow-glow hover:scale-105 active:scale-95 transition-all"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
