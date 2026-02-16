import React, { useState, useRef, useEffect } from 'react';
import { generateLegalResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, Loader2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: 'أهلاً بك أيها الزميل المستقبلي. أنا مساعدك القانوني الذكي. كيف يمكنني مساعدتك اليوم في دراستك أو أبحاثك؟',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      const responseText = await generateLegalResponse(history, userMsg.content);

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText || 'عذراً، لم أتمكن من معالجة طلبك.',
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        content: 'عذراً، حدث خطأ تقني. يرجى المحاولة مرة أخرى.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="bg-legal-50 p-4 border-b border-legal-200">
        <h2 className="text-xl font-bold text-legal-900 flex items-center gap-2">
          <Bot className="text-gold-500" />
          المستشار القانوني الذكي
        </h2>
        <p className="text-sm text-legal-600 mt-1">إجابات دقيقة، تحليل للقضايا، وشرح للمواد القانونية.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-legal-700 text-white' : 'bg-gold-100 text-gold-600'
            }`}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            
            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-legal-600 text-white rounded-tr-none' 
                : 'bg-white border border-legal-100 text-legal-900 rounded-tl-none'
            }`}>
              <div className="prose prose-sm max-w-none prose-p:my-1 prose-headings:text-inherit prose-strong:text-inherit">
                 <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
              <span className={`text-[10px] block mt-2 opacity-70 ${msg.role === 'user' ? 'text-legal-200' : 'text-legal-400'}`}>
                {new Date(msg.timestamp).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-legal-500 mr-12">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">جاري التحليل والصياغة...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-legal-50 border-t border-legal-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل عن أي مصطلح قانوني، قضية، أو مادة..."
            className="flex-1 px-4 py-3 rounded-xl border border-legal-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent bg-white"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-legal-700 text-white rounded-xl hover:bg-legal-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Send className="w-5 h-5 rtl:rotate-180" />}
          </button>
        </div>
        <div className="mt-2 text-center">
           <p className="text-xs text-legal-400 flex items-center justify-center gap-1">
             <AlertCircle size={12} />
             تنبيه: المعلومات المقدمة للأغراض التعليمية فقط ولا تغني عن الاستشارة القانونية الرسمية.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
