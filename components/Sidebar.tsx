import React from 'react';
import { AppTab } from '../types';
import { Scale, MessageSquare, FileSearch, GraduationCap, Languages, ScrollText, User, Info, LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onLogout: () => void;
  userPhoto: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, userPhoto }) => {
  const menuItems = [
    { id: AppTab.ASSISTANT, label: 'المساعد الذكي', icon: MessageSquare },
    { id: AppTab.RESEARCH, label: 'البحث والتلخيص', icon: FileSearch },
    { id: AppTab.ASSIGNMENTS, label: 'الأبحاث والواجبات', icon: GraduationCap },
    { id: AppTab.TRANSLATION, label: 'الترجمة القانونية', icon: Languages },
    { id: AppTab.DRAFTING, label: 'الصياغة القانونية', icon: ScrollText },
    { id: AppTab.PROFILE, label: 'حسابي', icon: User },
    { id: AppTab.ABOUT, label: 'عن المطور', icon: Info },
  ];

  return (
    <div className="h-screen w-20 md:w-64 bg-legal-900 text-white flex flex-col shadow-xl fixed right-0 top-0 transition-all duration-300 z-50">
      <div className="p-6 flex items-center justify-center md:justify-start gap-3 border-b border-legal-700">
        <Scale className="w-8 h-8 text-gold-400" />
        <span className="text-xl font-bold hidden md:block text-gold-400">الميزان AI</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-6 py-3 transition-colors duration-200
                    ${isActive ? 'bg-legal-700 text-gold-400 border-r-4 border-gold-400' : 'text-gray-300 hover:bg-legal-800 hover:text-white'}
                  `}
                >
                  <Icon className="w-6 h-6 min-w-[24px]" />
                  <span className="hidden md:block font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-legal-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-legal-800 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden md:block">تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
