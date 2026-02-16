import React, { useState } from 'react';
import { loginWithEmail, registerWithEmail } from '../services/firebase';
import { Scale, Lock, ShieldCheck, AlertCircle, Mail, Key, User, Loader2, ArrowRight } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await loginWithEmail(email, password);
      } else {
        if (!name.trim()) {
          throw new Error("missing-name");
        }
        await registerWithEmail(email, password, name);
      }
    } catch (err: any) {
      console.error(err);
      let errorMsg = 'حدث خطأ غير متوقع.';
      
      if (err.code) {
        switch (err.code) {
          case 'auth/invalid-email':
            errorMsg = 'البريد الإلكتروني غير صحيح.';
            break;
          case 'auth/user-disabled':
            errorMsg = 'تم تعطيل هذا الحساب.';
            break;
          case 'auth/user-not-found':
            errorMsg = 'لا يوجد حساب بهذا البريد الإلكتروني. يرجى إنشاء حساب جديد.';
            break;
          case 'auth/wrong-password':
            errorMsg = 'كلمة المرور غير صحيحة.';
            break;
          case 'auth/email-already-in-use':
            errorMsg = 'البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول.';
            break;
          case 'auth/weak-password':
            errorMsg = 'كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل).';
            break;
          case 'auth/invalid-credential':
               errorMsg = 'بيانات الدخول غير صحيحة، أو الحساب غير موجود. يرجى التأكد من البريد وكلمة المرور.';
               break;
          case 'auth/operation-not-allowed':
               errorMsg = 'التسجيل بالبريد الإلكتروني غير مفعل في إعدادات النظام.';
               break;
          case 'auth/too-many-requests':
               errorMsg = 'تم حظر الوصول مؤقتاً بسبب تكرار المحاولات الفاشلة. يرجى المحاولة لاحقاً.';
               break;
        }
      }
      
      if (err.message === "missing-name") {
        errorMsg = "يرجى كتابة الاسم الكامل.";
      }

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-legal-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-w-4xl w-full">
        
        {/* Left Side: Branding */}
        <div className="w-full md:w-1/2 bg-legal-800 p-12 flex flex-col justify-center items-center text-center text-white relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <Scale className="w-24 h-24 text-gold-400 mb-6" />
          <h1 className="text-4xl font-bold mb-4 font-sans text-gold-400">الميزان AI</h1>
          <p className="text-lg text-legal-200 mb-8 leading-relaxed">
            المنصة الذكية الأولى لطلاب الحقوق والقانون.
            <br/>
            بحث، تحليل، صياغة، وتعليم.
          </p>
          <div className="flex gap-4 text-sm text-legal-400">
            <div className="flex items-center gap-1"><ShieldCheck size={16}/> آمن</div>
            <div className="flex items-center gap-1"><Lock size={16}/> خاص</div>
          </div>
        </div>

        {/* Right Side: Login/Register Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <h2 className="text-3xl font-bold text-legal-900 mb-2">
            {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
          </h2>
          <p className="text-legal-500 mb-8">
            {isLogin ? 'مرحباً بعودتك لاستكمال رحلتك القانونية' : 'انضم الآن لمجتمع الميزان القانوني'}
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700 text-sm animate-pulse">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User className="absolute right-4 top-3.5 text-legal-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="الاسم الكامل"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pr-12 pl-4 py-3 rounded-xl border border-legal-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute right-4 top-3.5 text-legal-400 w-5 h-5" />
              <input
                type="email"
                placeholder="البريد الإلكتروني الجامعي أو الشخصي"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl border border-legal-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all"
                required
              />
            </div>

            <div className="relative">
              <Key className="absolute right-4 top-3.5 text-legal-400 w-5 h-5" />
              <input
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl border border-legal-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-legal-800 text-white py-3 rounded-xl font-bold hover:bg-legal-900 transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5" />
              ) : (
                <>
                  {isLogin ? 'دخول' : 'تسجيل'}
                  <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
                setPassword('');
              }}
              className="text-legal-600 hover:text-gold-600 font-medium transition-colors text-sm"
            >
              {isLogin ? 'ليس لديك حساب؟ سجل الآن' : 'لديك حساب بالفعل؟ تسجيل الدخول'}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-legal-100 text-center">
             <p className="text-xs text-legal-400 leading-relaxed">
               بالدخول للموقع، أنت توافق على استخدامه للأغراض التعليمية القانونية فقط.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;