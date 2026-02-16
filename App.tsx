import React, { useState, useEffect } from 'react';
import { subscribeToAuthChanges, logout } from './services/firebase';
import { UserProfile, AppTab } from './types';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import Assistant from './components/Assistant';
import Research from './components/Research';
import Assignments from './components/Assignments';
import Translation from './components/Translation';
import Drafting from './components/Drafting';
import About from './components/About';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.ASSISTANT);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setActiveTab(AppTab.ASSISTANT);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-legal-50 flex items-center justify-center">
        <div className="animate-pulse text-legal-800 font-bold text-xl">جاري التحميل...</div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.ASSISTANT: return <Assistant />;
      case AppTab.RESEARCH: return <Research />;
      case AppTab.ASSIGNMENTS: return <Assignments />;
      case AppTab.TRANSLATION: return <Translation />;
      case AppTab.DRAFTING: return <Drafting />;
      case AppTab.PROFILE: return <Profile user={user} />;
      case AppTab.ABOUT: return <About />;
      default: return <Assistant />;
    }
  };

  return (
    <div className="flex min-h-screen bg-legal-50 font-sans" dir="rtl">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        userPhoto={user.photoURL}
      />
      <main className="flex-1 mr-20 md:mr-64 p-4 md:p-6 h-screen overflow-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
