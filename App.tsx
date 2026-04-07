
import React, { useState } from 'react';
import { AppMode } from './types';
import SymptomChecker from './components/SymptomChecker';
import MedicineIdentifier from './components/MedicineIdentifier';
import ImageEditor from './components/ImageEditor';
import { Stethoscope, Pill, Image as ImageIcon, Info, Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AppMode>(AppMode.SYMPTOM_CHECKER);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeMode) {
      case AppMode.SYMPTOM_CHECKER:
        return <SymptomChecker />;
      case AppMode.MEDICINE_IDENTIFIER:
        return <MedicineIdentifier />;
      case AppMode.IMAGE_EDITOR:
        return <ImageEditor />;
      default:
        return <SymptomChecker />;
    }
  };

  const navItems = [
    { mode: AppMode.SYMPTOM_CHECKER, label: 'Symptom Checker', icon: <Stethoscope size={20} /> },
    { mode: AppMode.MEDICINE_IDENTIFIER, label: 'Identify Medicine', icon: <Pill size={20} /> },
    { mode: AppMode.IMAGE_EDITOR, label: 'Label Designer', icon: <ImageIcon size={20} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-indigo-600 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <h1 className="font-bold text-xl flex items-center gap-2">
          <Pill className="text-white" /> HomeoHeal AI
        </h1>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <nav className={`${
        isMenuOpen ? 'block' : 'hidden'
      } md:block w-full md:w-64 bg-white border-r border-gray-200 h-screen sticky top-0 overflow-y-auto z-40`}>
        <div className="p-6 hidden md:block">
          <h1 className="font-bold text-2xl text-indigo-600 flex items-center gap-2">
            <Pill size={32} /> HomeoHeal
          </h1>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Homeopathy Assistant</p>
        </div>

        <div className="px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.mode}
              onClick={() => {
                setActiveMode(item.mode);
                setIsMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeMode === item.mode
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-100 hidden md:block">
          <div className="bg-amber-50 rounded-lg p-4 flex gap-3">
            <Info className="text-amber-500 shrink-0" size={20} />
            <p className="text-xs text-amber-800 leading-tight">
              <b>Disclaimer:</b> AI suggestions are for educational purposes. Consult a certified homeopath.
            </p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
