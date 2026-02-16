import React, { useState } from 'react';
import { generateAssignment } from '../services/geminiService';
import { GraduationCap, Book, Loader2, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Assignments: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('الفرقة الأولى');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    try {
      const content = await generateAssignment(topic, level);
      setResult(content || '');
    } catch (error) {
      alert("حدث خطأ أثناء إنشاء البحث.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-8 px-2">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-legal-200 shrink-0">
        <h2 className="text-2xl font-bold text-legal-900 mb-4 flex items-center gap-2">
          <GraduationCap className="text-gold-500" />
          مساعد الأبحاث الأكاديمية
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="md:col-span-3">
            <label className="block text-sm font-bold text-legal-700 mb-2">موضوع البحث أو الواجب</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="مثال: أركان المسؤولية التقصيرية في القانون المدني"
              className="w-full px-4 py-4 rounded-xl border border-legal-300 focus:ring-2 focus:ring-gold-400 focus:outline-none text-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-legal-700 mb-2">المرحلة الدراسية</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-4 py-4 rounded-xl border border-legal-300 focus:ring-2 focus:ring-gold-400 focus:outline-none bg-white text-lg"
            >
              <option>الفرقة الأولى</option>
              <option>الفرقة الثانية</option>
              <option>الفرقة الثالثة</option>
              <option>الفرقة الرابعة</option>
              <option>دراسات عليا</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!topic || isLoading}
          className="mt-6 w-full bg-legal-800 text-white py-4 rounded-xl font-bold hover:bg-legal-900 disabled:opacity-50 transition-colors flex justify-center items-center gap-2 text-lg shadow-md"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <Book className="w-5 h-5" />}
          إنشاء هيكل البحث والمحتوى
        </button>
      </div>

      {result && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-legal-200 shrink-0">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h3 className="text-xl font-bold text-legal-900">المسودة المقترحة</h3>
            <button 
              className="text-legal-600 hover:text-legal-900 flex items-center gap-2 text-sm bg-legal-50 p-2 rounded-lg"
              onClick={() => navigator.clipboard.writeText(result)}
            >
              <Download className="w-4 h-4" />
              نسخ النص
            </button>
          </div>
          <div className="prose prose-lg prose-legal max-w-none">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;