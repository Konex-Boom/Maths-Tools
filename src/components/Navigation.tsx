import React from 'react';
import { Calculator, Sigma, Binary, BarChart3, ArrowRightLeft, Gamepad2 } from 'lucide-react';
import type { TabType } from '../types/mathTypes';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  { id: 'algebra' as TabType, label: 'Algèbre', icon: Sigma },
  { id: 'arithmetic' as TabType, label: 'Arithmétique', icon: Binary },
  { id: 'calculator' as TabType, label: 'Calculatrice', icon: Calculator },
  { id: 'statistics' as TabType, label: 'Statistiques', icon: BarChart3 },
  { id: 'conversions' as TabType, label: 'Conversions', icon: ArrowRightLeft },
  { id: 'bonus' as TabType, label: 'Bonus', icon: Gamepad2 }
];

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="bg-white shadow-lg rounded-lg p-4 mb-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
              }`}
            >
              <Icon size={18} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};