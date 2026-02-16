import React, { useState } from 'react';
import { summarizeLegalDocument } from '../services/geminiService';
import { Upload, FileText, CheckCircle, Loader2, FileDown, BookOpen } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Research: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<{ simple: string, detailed: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setSummary(null);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        let encoded = reader.result?.toString().replace(/^data:(.*,)?/, '') || '';
        resolve(encoded);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsLoading(true);
    try {
      const base64 = await convertToBase64(file);
      const result = await summarizeLegalDocument(base64, file.type);
      setSummary(result);
    } catch (error) {
      alert("حدث خطأ أثناء تحليل الملف. يرجى التأكد من أن الملف نصي أو صورة واضحة.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!summary) return;
    const text = `--- ملخص بسيط ---\n\n${summary.simple}\n\n--- تحليل تفصيلي ---\n\n${summary.detailed}`;
    const element = document.createElement("a");
    const fileBlob = new Blob([text], {type: 'text/plain'});
    element.href = URL.createObjectURL(fileBlob);
    element.download = `analysis-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-8 px-2">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-legal-200 shrink-0">
        <h2 className="text-2xl font-bold text-legal-900 mb-4 flex items-center gap-2">
          <BookOpen className="text-gold-500" />
          البحث والتلخيص الذكي
        </h2>
        <p className="text-legal-600 mb-6">ارفع ملفات PDF أو صور لقضايا أو مراجع، واحصل على تحليل فوري.</p>

        <div className="border-2 border-dashed border-legal-300 rounded-xl p-8 flex flex-col items-center justify-center bg-legal-50 hover:bg-legal-100 transition-colors cursor-pointer relative min-h-[200px]">
          <input 
            type="file" 
            accept="application/pdf, image/png, image/jpeg"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {file ? (
             <div className="flex flex-col items-center gap-2 text-legal-700">
               <CheckCircle className="w-12 h-12 text-green-500" />
               <span className="font-semibold text-lg">{file.name}</span>
               <span className="text-sm text-legal-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
             </div>
          ) : (
            <div className="flex flex-col items-center gap-3 text-legal-500">
              <Upload className="w-12 h-12 mb-2" />
              <span className="font-semibold text-xl">اضغط لرفع ملف أو اسحبه هنا</span>
              <span className="text-base">PDF, PNG, JPG (Max 5MB)</span>
            </div>
          )}
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!file || isLoading}
          className="mt-6 w-full bg-legal-800 text-white py-4 rounded-xl font-bold hover:bg-legal-900 disabled:opacity-50 transition-colors flex justify-center items-center gap-2 text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" />
              جاري التحليل...
            </>
          ) : 'بدء التحليل'}
        </button>
      </div>

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-legal-200 flex flex-col">
            <h3 className="text-lg font-bold text-legal-800 mb-4 border-b pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold-500" />
              التلخيص السريع
            </h3>
            <div className="prose prose-sm prose-legal">
              <ReactMarkdown>{summary.simple}</ReactMarkdown>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-legal-200 flex flex-col">
             <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-bold text-legal-800 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-legal-700" />
                  التحليل العميق
                </h3>
                <button onClick={handleDownload} className="text-legal-500 hover:text-legal-900" title="تحميل التحليل">
                  <FileDown className="w-5 h-5" />
                </button>
             </div>
            <div className="prose prose-sm prose-legal">
              <ReactMarkdown>{summary.detailed}</ReactMarkdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Research;