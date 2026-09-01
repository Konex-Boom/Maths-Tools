import React, { useState } from 'react';
import { FunctionSquare, Grid3x3, LayoutGrid } from 'lucide-react';
import { solveQuadratic, solveLinearSystem2x2, solveLinearSystem3x3 } from '../utils/mathUtils';
import type { QuadraticEquation, LinearSystem2x2, LinearSystem3x3 } from '../types/mathTypes';

export const AlgebraSection: React.FC = () => {
  const [quadratic, setQuadratic] = useState<QuadraticEquation>({ a: 1, b: -3, c: 2 });
  const [system2x2, setSystem2x2] = useState<LinearSystem2x2>({
    a1: 2, b1: 3, c1: 7,
    a2: 1, b2: -1, c2: 1
  });
  const [system3x3, setSystem3x3] = useState<LinearSystem3x3>({
    a1: 2, b1: 1, c1: -1, d1: 8,
    a2: -3, b2: -1, c2: 2, d2: -11,
    a3: -2, b3: 1, c3: 2, d3: -3
  });

  const quadSolution = solveQuadratic(quadratic);
  const linear2x2Solution = solveLinearSystem2x2(system2x2);
  const linear3x3Solution = solveLinearSystem3x3(system3x3);

  return (
    <div className="space-y-6">
      {/* Équations du 2nd degré */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <FunctionSquare className="w-5 h-5 text-white" />
          </span>
          Équations du 2nd degré
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Coefficients (ax² + bx + c = 0)</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coefficient a:</label>
                <input
                  type="number"
                  value={quadratic.a}
                  onChange={(e) => setQuadratic({ ...quadratic, a: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coefficient b:</label>
                <input
                  type="number"
                  value={quadratic.b}
                  onChange={(e) => setQuadratic({ ...quadratic, b: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coefficient c:</label>
                <input
                  type="number"
                  value={quadratic.c}
                  onChange={(e) => setQuadratic({ ...quadratic, c: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Résolution</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-600">Équation:</span>
                <p className="text-lg font-mono">{quadratic.a}x² + {quadratic.b}x + {quadratic.c} = 0</p>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-600">Discriminant:</span>
                <p className="text-lg font-mono">Δ = {quadSolution.discriminant}</p>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-600">Solutions:</span>
                {quadSolution.roots.real.length > 0 ? (
                  <div>
                    {quadSolution.roots.real.map((root, index) => (
                      <p key={index} className="text-lg font-mono">x{index + 1} = {root.toFixed(4)}</p>
                    ))}
                  </div>
                ) : (
                  <div>
                    {quadSolution.roots.complex.map((root, index) => (
                      <p key={index} className="text-lg font-mono">
                        x{index + 1} = {root.real.toFixed(4)} {root.imaginary >= 0 ? '+' : ''} {root.imaginary.toFixed(4)}i
                      </p>
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-600">Forme factorisée:</span>
                <p className="text-lg font-mono">{quadSolution.factorizedForm}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Systèmes linéaires 2x2 */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Grid3x3 className="w-5 h-5 text-white" />
          </span>
          Système linéaire 2×2
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Équations</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={system2x2.a1}
                  onChange={(e) => setSystem2x2({ ...system2x2, a1: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>x +</span>
                <input
                  type="number"
                  value={system2x2.b1}
                  onChange={(e) => setSystem2x2({ ...system2x2, b1: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>y =</span>
                <input
                  type="number"
                  value={system2x2.c1}
                  onChange={(e) => setSystem2x2({ ...system2x2, c1: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={system2x2.a2}
                  onChange={(e) => setSystem2x2({ ...system2x2, a2: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>x +</span>
                <input
                  type="number"
                  value={system2x2.b2}
                  onChange={(e) => setSystem2x2({ ...system2x2, b2: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>y =</span>
                <input
                  type="number"
                  value={system2x2.c2}
                  onChange={(e) => setSystem2x2({ ...system2x2, c2: parseFloat(e.target.value) || 0 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Solution</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              {linear2x2Solution.error ? (
                <p className="text-red-600 font-medium">{linear2x2Solution.error}</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-lg font-mono">x = {linear2x2Solution.solution?.x.toFixed(4)}</p>
                  <p className="text-lg font-mono">y = {linear2x2Solution.solution?.y.toFixed(4)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Systèmes linéaires 3x3 */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <LayoutGrid className="w-5 h-5 text-white" />
          </span>
          Système linéaire 3×3
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Équations</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <input
                  type="number"
                  value={system3x3.a1}
                  onChange={(e) => setSystem3x3({ ...system3x3, a1: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>x +</span>
                <input
                  type="number"
                  value={system3x3.b1}
                  onChange={(e) => setSystem3x3({ ...system3x3, b1: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>y +</span>
                <input
                  type="number"
                  value={system3x3.c1}
                  onChange={(e) => setSystem3x3({ ...system3x3, c1: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>z =</span>
                <input
                  type="number"
                  value={system3x3.d1}
                  onChange={(e) => setSystem3x3({ ...system3x3, d1: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <input
                  type="number"
                  value={system3x3.a2}
                  onChange={(e) => setSystem3x3({ ...system3x3, a2: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>x +</span>
                <input
                  type="number"
                  value={system3x3.b2}
                  onChange={(e) => setSystem3x3({ ...system3x3, b2: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>y +</span>
                <input
                  type="number"
                  value={system3x3.c2}
                  onChange={(e) => setSystem3x3({ ...system3x3, c2: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>z =</span>
                <input
                  type="number"
                  value={system3x3.d2}
                  onChange={(e) => setSystem3x3({ ...system3x3, d2: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <input
                  type="number"
                  value={system3x3.a3}
                  onChange={(e) => setSystem3x3({ ...system3x3, a3: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>x +</span>
                <input
                  type="number"
                  value={system3x3.b3}
                  onChange={(e) => setSystem3x3({ ...system3x3, b3: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>y +</span>
                <input
                  type="number"
                  value={system3x3.c3}
                  onChange={(e) => setSystem3x3({ ...system3x3, c3: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span>z =</span>
                <input
                  type="number"
                  value={system3x3.d3}
                  onChange={(e) => setSystem3x3({ ...system3x3, d3: parseFloat(e.target.value) || 0 })}
                  className="w-14 px-2 py-1 border border-gray-300 rounded text-center"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Solution</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              {linear3x3Solution.error ? (
                <p className="text-red-600 font-medium">{linear3x3Solution.error}</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-lg font-mono">x = {linear3x3Solution.solution?.x.toFixed(4)}</p>
                  <p className="text-lg font-mono">y = {linear3x3Solution.solution?.y.toFixed(4)}</p>
                  <p className="text-lg font-mono">z = {linear3x3Solution.solution?.z.toFixed(4)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};