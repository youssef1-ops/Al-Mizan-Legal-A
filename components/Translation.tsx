import React, { useState } from 'react';
import { translateLegalText } from '../services/geminiService';
import { Languages, ArrowLeftRight, Loader2, Copy, Trash2 } from 'lucide-react';

const Translation: React.FC = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [direction, setDirection] = useState<'ar_to_en' | 'en_to_ar'>('ar_to_en');
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    try {
      const targetLang = direction === 'ar_to_en' ? 'en' : 'ar';
      const result = await translateLegalText(sourceText, targetLang);
      setTargetText(result || '');
    } catch (error) {
      alert("فشل الترجمة");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-8 px-2">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-legal-200">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
           <div>
              <h2 className="text-3xl font-bold text-legal-900 flex items-center gap-3">
                <Languages className="text-gold-500 w-8 h-8" />
                الترجمة القانونية المتخصصة
              </h2>
              <p className="text-legal-500 mt-2 text-lg">ترجمة مصطلحات وعقود بدقة قانونية عالية.</p>
           </div>
          
          <button
            onClick={() => setDirection(prev => prev === 'ar_to_en' ? 'en_to_ar' : 'ar_to_en')}
            className="flex items-center gap-3 text-legal-700 hover:text-white hover:bg-legal-700 font-bold px-6 py-3 rounded-2xl bg-legal-100 transition-all shadow-sm"
          >
            {direction === 'ar_to_en' ? 'عربي ⬅️ إنجليزي' : 'English ⬅️ Arabic'}
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
          {/* Source Input */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-2">
              <label className="text-lg font-bold text-legal-700">
                {direction === 'ar_to_en' ? 'النص الأصلي (عربي)' : 'Source Text (English)'}
              </label>
              {sourceText && (
                <button onClick={() => setSourceText('')} className="text-red-400 hover:text-red-600">
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder={direction === 'ar_to_en' ? 'اكتب النص القانوني أو الصق العقد هنا...' : 'Enter legal text or paste contract here...'}
              className="flex-1 w-full p-6 rounded-3xl border-2 border-legal-200 focus:border-gold-400 focus:ring-4 focus:ring-gold-100 focus:outline-none resize-none bg-legal-50 text-lg leading-relaxed transition-all shadow-inner"
              style={{ direction: direction === 'ar_to_en' ? 'rtl' : 'ltr' }}
            />
          </div>

          {/* Target Output */}
          <div className="flex flex-col gap-3 relative">
            <label className="text-lg font-bold text-legal-700 px-2">
               {direction === 'ar_to_en' ? 'الترجمة (English)' : 'الترجمة (عربي)'}
            </label>
            <div className={`flex-1 w-full p-6 rounded-3xl border-2 border-legal-200 bg-white overflow-y-auto text-lg leading-relaxed shadow-inner ${!targetText ? 'flex items-center justify-center text-legal-400' : ''}`}
               style={{ direction: direction === 'ar_to_en' ? 'ltr' : 'rtl' }}
            >
              {isLoading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gold-400 rounded-full opacity-20 animate-ping"></div>
                    <Loader2 className="animate-spin w-10 h-10 text-gold-500 relative z-10" />
                  </div>
                  <span className="font-medium animate-pulse">جاري صياغة الترجمة القانونية...</span>
                </div>
              ) : targetText ? (
                targetText
              ) : (
                <div className="text-center opacity-50">
                  <Languages className="w-16 h-16 mx-auto mb-4 text-legal-300" />
                  <p>ستظهر الترجمة هنا</p>
                </div>
              )}
            </div>
            {targetText && (
              <button 
                onClick={() => navigator.clipboard.writeText(targetText)}
                className="absolute top-12 left-6 p-3 bg-legal-100 hover:bg-gold-400 hover:text-white rounded-xl text-legal-600 transition-colors shadow-sm"
                title="نسخ النص"
              >
                <Copy className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Big Translate Button */}
        <div className="mt-8">
          <button
            onClick={handleTranslate}
            disabled={!sourceText || isLoading}
            className="w-full bg-legal-900 text-white py-5 rounded-3xl font-bold text-xl hover:bg-legal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] flex justify-center items-center gap-3 border-b-4 border-legal-950"
          >
            {isLoading ? (
              <Loader2 className="animate-spin w-6 h-6" />
            ) : (
              <Languages className="w-6 h-6" />
            )}
            {isLoading ? 'جاري الترجمة...' : 'ترجمة النص الآن'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Translation;