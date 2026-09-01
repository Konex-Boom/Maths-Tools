import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { calculateStatistics } from '../utils/mathUtils';

export const StatisticsSection: React.FC = () => {
  const [dataInput, setDataInput] = useState('1, 2, 3, 4, 5, 6, 7, 8, 9, 10');
  
  const parseData = (input: string): number[] => {
    return input
      .split(',')
      .map(item => parseFloat(item.trim()))
      .filter(num => !isNaN(num));
  };

  const data = parseData(dataInput);
  const stats = data.length > 0 ? calculateStatistics(data) : null;

  const generateHistogram = (values: number[]) => {
    if (values.length === 0) return [];
    
    const min = Math.min(...values);
    const max = Math.max(...values);
    const bins = 10;
    const binWidth = (max - min) / bins;
    
    const histogram = Array(bins).fill(0);
    
    values.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    return histogram.map((count, index) => ({
      range: `${(min + index * binWidth).toFixed(1)}-${(min + (index + 1) * binWidth).toFixed(1)}`,
      count,
      percentage: (count / values.length) * 100
    }));
  };

  const histogram = data.length > 0 ? generateHistogram(data) : [];
  const maxCount = Math.max(...histogram.map(bin => bin.count));

  return (
    <div className="space-y-6">
      {/* Entrée des données */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <BarChart3 className="w-5 h-5 text-white" />
          </span>
          Analyse statistique
        </h2>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Données (séparées par des virgules):
          </label>
          <textarea
            value={dataInput}
            onChange={(e) => setDataInput(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="1, 2, 3, 4, 5..."
          />
          <p className="text-sm text-gray-500 mt-1">
            {data.length} valeurs détectées
          </p>
        </div>
      </div>

      {stats && (
        <>
          {/* Statistiques descriptives */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Statistiques descriptives</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-blue-600">Moyenne</div>
                <div className="text-2xl font-bold text-blue-800">{stats.mean.toFixed(4)}</div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-green-600">Médiane</div>
                <div className="text-2xl font-bold text-green-800">{stats.median.toFixed(4)}</div>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-purple-600">Variance</div>
                <div className="text-2xl font-bold text-purple-800">{stats.variance.toFixed(4)}</div>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-orange-600">Écart-type</div>
                <div className="text-2xl font-bold text-orange-800">{stats.standardDeviation.toFixed(4)}</div>
              </div>
            </div>
          </div>

          {/* Histogramme */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Histogramme</h3>
            
            <div className="space-y-2">
              {histogram.map((bin, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-20 text-sm text-gray-600 font-mono">
                    {bin.range}
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(bin.count / maxCount) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                      {bin.count}
                    </div>
                  </div>
                  <div className="w-12 text-sm text-gray-600">
                    {bin.percentage.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nuage de points */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Visualisation des données</h3>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-end justify-between h-32 gap-1">
                {data.slice(0, 20).map((value, index) => {
                  const maxValue = Math.max(...data);
                  const height = (value / maxValue) * 100;
                  return (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-blue-500 to-purple-600 min-w-0 flex-1 rounded-t transition-all duration-300 hover:opacity-80"
                      style={{ height: `${height}%` }}
                      title={`Point ${index + 1}: ${value}`}
                    />
                  );
                })}
              </div>
              <div className="text-xs text-gray-500 mt-2 text-center">
                {data.length > 20 ? `Affichage des 20 premiers points sur ${data.length}` : `${data.length} points`}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};