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
    <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon size={20} className={isActive ? 'text-white' : 'text-gray-500'} />
            <span>{tab.label}</span>
            {isActive && <span className="ml-auto hidden lg:block w-1.5 h-1.5 rounded-full bg-white" />}
          </button>
        );
      })}
    </nav>
  );
};