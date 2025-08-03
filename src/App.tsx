import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { AlgebraSection } from './components/AlgebraSection';
import { ArithmeticSection } from './components/ArithmeticSection';
import { CalculatorSection } from './components/CalculatorSection';
import { StatisticsSection } from './components/StatisticsSection';
import { ConversionsSection } from './components/ConversionsSection';
import { BonusSection } from './components/BonusSection';
import type { TabType } from './types/mathTypes';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('algebra');

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'algebra':
        return <AlgebraSection />;
      case 'arithmetic':
        return <ArithmeticSection />;
      case 'calculator':
        return <CalculatorSection />;
      case 'statistics':
        return <StatisticsSection />;
      case 'conversions':
        return <ConversionsSection />;
      case 'bonus':
        return <BonusSection />;
      default:
        return <AlgebraSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📐 Boîte à outils mathématiques
          </h1>
          <p className="text-lg text-gray-600">
            Algèbre, arithmétique, statistiques et conversions avancées
          </p>
        </div>

        {/* Navigation */}
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Contenu principal */}
        <div className="transition-all duration-300 ease-in-out">
          {renderActiveSection()}
        </div>

        {/* Pied de page */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Boîte à outils mathématiques avancée - Interface interactive et intuitive</p>
        </footer>
      </div>
    </div>
  );
}

export default App;