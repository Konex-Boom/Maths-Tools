import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { AlgebraSection } from './components/AlgebraSection';
import { ArithmeticSection } from './components/ArithmeticSection';
import { CalculatorSection } from './components/CalculatorSection';
import { StatisticsSection } from './components/StatisticsSection';
import { ConversionsSection } from './components/ConversionsSection';
import { BonusSection } from './components/BonusSection';
import { Ruler } from 'lucide-react';
import type { TabType } from './types/mathTypes';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('algebra');

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'algebra':
        return <AlgebraSection key="algebra" />;
      case 'arithmetic':
        return <ArithmeticSection key="arithmetic" />;
      case 'calculator':
        return <CalculatorSection key="calculator" />;
      case 'statistics':
        return <StatisticsSection key="statistics" />;
      case 'conversions':
        return <ConversionsSection key="conversions" />;
      case 'bonus':
        return <BonusSection key="bonus" />;
      default:
        return <AlgebraSection key="algebra" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100/60 lg:flex">
      {/* Barre latérale */}
      <aside className="bg-slate-900 lg:w-64 lg:flex lg:flex-col lg:min-h-screen lg:sticky lg:top-0 lg:h-screen">
        {/* Marque */}
        <div className="flex items-center gap-3 px-5 pt-5 pb-4 lg:px-6 lg:py-6">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-blue-600/30 shrink-0">
            <Ruler className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold leading-tight">Maths Tools</h1>
            <p className="text-gray-400 text-xs leading-tight hidden sm:block">
              Boîte à outils mathématiques
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-4 lg:px-3 flex-1">
          <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Pied de page de la barre latérale */}
        <div className="hidden lg:block px-6 py-5 border-t border-white/5">
          <p className="text-gray-500 text-xs text-center">
            Algèbre, arithmétique, statistiques et conversions
          </p>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1">
        <div className="px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <header className="mb-6 lg:mb-8">
            <p className="text-sm font-medium text-blue-600 mb-1">
              {activeTab === 'algebra' && 'Algèbre'}
              {activeTab === 'arithmetic' && 'Arithmétique'}
              {activeTab === 'calculator' && 'Calculatrice'}
              {activeTab === 'statistics' && 'Statistiques'}
              {activeTab === 'conversions' && 'Conversions'}
              {activeTab === 'bonus' && 'Bonus'}
            </p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              Boîte à outils mathématiques
            </h2>
            <p className="text-gray-500 mt-1">
              Un ensemble d'outils pédagogiques interactifs et intuitifs
            </p>
          </header>

          <div className="transition-all duration-300 ease-in-out">
            {renderActiveSection()}
          </div>

          <footer className="mt-12 text-center text-gray-500 text-sm">
            <p>Interface interactive et responsive - Développé avec React, TypeScript et Tailwind CSS</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;