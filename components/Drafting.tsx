import React, { useState } from 'react';
import { draftLegalDocument } from '../services/geminiService';
import { DraftingType } from '../types';
import { ScrollText, PenTool, Loader2, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Drafting: React.FC = () => {
  const [docType, setDocType] = useState<DraftingType>('memo');
  const [details, setDetails] = useState('');
  const [parties, setParties] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDraft = async () => {
    if (!details) return;
    setIsLoading(true);
    try {
      const content = await draftLegalDocument({ type: docType, details, parties });
      setResult(content || '');
    } catch (error) {
      alert("حدث خطأ أثناء الصياغة.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-8 px-2">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-legal-200 shrink-0">
        <h2 className="text-2xl font-bold text-legal-900 mb-6 flex items-center gap-2">
          <ScrollText className="text-gold-500" />
          منصة الصياغة القانونية
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-bold text-legal-700 mb-2">نوع الوثيقة</label>
            <div className="relative">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as DraftingType)}
                className="w-full px-4 py-4 rounded-xl border border-legal-300 focus:ring-2 focus:ring-gold-400 focus:outline-none bg-white text-lg appearance-none cursor-pointer"
              >
                <option value="memo">مذكرة قانونية / دفاع</option>
                <option value="contract">عقد اتفاق</option>
                <option value="lawsuit">صحيفة دعوى</option>
                <option value="free">صياغة حرة</option>
              </select>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-legal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-legal-700 mb-2">أطراف الموضوع (اختياري)</label>
            <input
              type="text"
              value={parties}
              onChange={(e) => setParties(e.target.value)}
              placeholder="مثال: البائع (أحمد)، المشتري (محمد)"
              className="w-full px-4 py-4 rounded-xl border border-legal-300 focus:ring-2 focus:ring-gold-400 focus:outline-none text-lg"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-legal-700 mb-2">تفاصيل الموضوع والطلبات</label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="اشرح الموضوع القانوني، الوقائع، والطلبات المراد صياغتها..."
            className="w-full h-48 px-4 py-4 rounded-xl border border-legal-300 focus:ring-2 focus:ring-gold-400 focus:outline-none resize-none text-lg"
          />
        </div>

        <button
          onClick={handleDraft}
          disabled={!details || isLoading}
          className="w-full bg-legal-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-legal-900 disabled:opacity-50 transition-colors flex justify-center items-center gap-2 shadow-lg"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <PenTool className="w-5 h-5" />}
          إنشاء الصياغة الآن
        </button>
      </div>

      {result && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-legal-200 shrink-0 relative">
          <button 
             onClick={() => navigator.clipboard.writeText(result)}
             className="absolute top-6 left-6 text-legal-500 hover:text-legal-900 bg-legal-50 p-2 rounded-lg hover:bg-gold-100 transition-colors"
             title="حفظ النص"
          >
            <Save className="w-6 h-6" />
          </button>
          <h3 className="text-xl font-bold text-legal-900 mb-6 border-b border-legal-100 pb-4">المسودة النهائية</h3>
          <div className="prose prose-lg prose-legal max-w-none text-justify">
             <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default Drafting;