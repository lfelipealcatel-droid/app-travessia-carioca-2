import React, { useState } from 'react';
import { AppProvider } from './AppContext';
import BottomNav from './components/BottomNav';
import Home from './screens/Home';
import Transport from './screens/Transport';
import Payments from './screens/Payments';
import Rewards from './screens/Rewards';
import Profile from './screens/Profile';
import { AnimatePresence, motion } from 'motion/react';

const Layout: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <Home setActiveTab={setActiveTab} />;
      case 'transport': return <Transport setActiveTab={setActiveTab} />;
      case 'payments': return <Payments setActiveTab={setActiveTab} />;
      case 'rewards': return <Rewards setActiveTab={setActiveTab} />;
      case 'profile': return <Profile />;
      default: return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden font-sans">
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-200 flex items-center justify-center p-0 sm:p-4">
        <Layout />
      </div>
    </AppProvider>
  );
}
