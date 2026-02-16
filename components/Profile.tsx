import React from 'react';
import { UserProfile } from '../types';
import { User as UserIcon, Mail, Shield } from 'lucide-react';

interface ProfileProps {
  user: UserProfile;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6 bg-legal-50">
      <div className="flex flex-col items-center justify-start min-h-full">
        <div className="bg-white rounded-3xl shadow-lg w-full max-w-lg overflow-hidden shrink-0 mb-8">
          <div className="h-32 bg-legal-800 relative">
            <div className="absolute -bottom-16 right-1/2 translate-x-1/2">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-md bg-legal-200 flex items-center justify-center">
                  <UserIcon className="w-16 h-16 text-legal-500" />
                </div>
              )}
            </div>
          </div>
          
          <div className="pt-20 pb-8 px-8 text-center">
            <h2 className="text-2xl font-bold text-legal-900 mb-1">{user.displayName || 'مستخدم قانوني'}</h2>
            <p className="text-legal-500 mb-6 flex items-center justify-center gap-2">
              <Mail size={16} />
              {user.email}
            </p>

            <div className="bg-legal-50 rounded-xl p-4 border border-legal-100 text-right">
              <h3 className="font-bold text-legal-800 mb-3 border-b border-legal-200 pb-2">بيانات العضوية</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-legal-500">الحالة</span>
                  <span className="text-green-600 font-bold flex items-center gap-1">
                    <Shield size={14} /> نشط
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-legal-500">نوع الحساب</span>
                  <span className="text-legal-800 font-medium">طالب حقوق</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-legal-500">تاريخ التسجيل</span>
                  <span className="text-legal-800 font-medium">{new Date().toLocaleDateString('ar-EG')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;