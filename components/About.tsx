import React from 'react';
import { User, MessageCircle, Facebook, Instagram } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6 bg-legal-50">
      <div className="flex flex-col items-center justify-start min-h-full">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden shrink-0 mb-8">
          <div className="bg-legal-900 p-10 text-center relative">
            <div className="w-24 h-24 bg-gold-400 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg border-4 border-legal-800">
              <User className="w-12 h-12 text-legal-900" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">عن المطور</h2>
            <p className="text-legal-300">منصة الميزان للتعليم القانوني الذكي</p>
          </div>
          
          <div className="p-10">
            <p className="text-center text-lg text-legal-600 mb-10 leading-relaxed">
              تم تطوير هذه المنصة لتكون المرجع الأول لطلاب الحقوق، حيث تجمع بين دقة المعلومة القانونية وقوة الذكاء الاصطناعي لتسهيل البحث والدراسة والصياغة.
            </p>

            <h3 className="text-center font-bold text-legal-800 mb-8 text-xl">تواصل معنا</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a 
                href="https://www.facebook.com/profile.php?id=100069295050296" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Facebook className="w-10 h-10 mb-3" />
                <span className="font-bold">Facebook</span>
              </a>

              <a 
                href="https://www.instagram.com/called_vg?igsh=ejZ6ZHBibmJoMXI2" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#E1306C]/10 text-[#E1306C] hover:bg-gradient-to-tr hover:from-[#833AB4] hover:to-[#E1306C] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Instagram className="w-10 h-10 mb-3" />
                <span className="font-bold">Instagram</span>
              </a>

              <a 
                href="https://wa.me/201030067265" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <MessageCircle className="w-10 h-10 mb-3" />
                <span className="font-bold">WhatsApp</span>
              </a>
            </div>
            
            <div className="mt-8 text-center text-sm text-legal-500 font-mono" dir="ltr">
              WhatsApp: +20 103 006 7265
            </div>
          </div>
          
          <div className="bg-gray-50 p-6 text-center text-sm text-gray-400 border-t">
            جميع الحقوق محفوظة © {new Date().getFullYear()} الميزان AI
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;