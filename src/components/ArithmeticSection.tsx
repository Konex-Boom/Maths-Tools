import React, { useState } from 'react';
import { Repeat, Zap, Target } from 'lucide-react';
import { isPrime, primeFactorization } from '../utils/mathUtils';
import { numberBaseConversions } from '../utils/conversionUtils';

export const ArithmeticSection: React.FC = () => {
  const [decimalInput, setDecimalInput] = useState('42');
  const [binaryInput1, setBinaryInput1] = useState('1010');
  const [binaryInput2, setBinaryInput2] = useState('1100');
  const [primeInput, setPrimeInput] = useState('97');

  const decimal = parseInt(decimalInput) || 0;
  const primeNum = parseInt(primeInput) || 0;

  return (
    <div className="space-y-6">
      {/* Conversions de base */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Repeat className="w-5 h-5 text-white" />
          </span>
          Conversions de base
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre décimal:
            </label>
            <input
              type="number"
              value={decimalInput}
              onChange={(e) => setDecimalInput(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Binaire:</span>
              <p className="text-lg font-mono text-blue-600">{numberBaseConversions.decimalToBinary(decimal)}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Hexadécimal:</span>
              <p className="text-lg font-mono text-purple-600">{numberBaseConversions.decimalToHex(decimal)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Opérations binaires */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Zap className="w-5 h-5 text-white" />
          </span>
          Opérations binaires
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre binaire 1:</label>
              <input
                type="text"
                value={binaryInput1}
                onChange={(e) => setBinaryInput1(e.target.value.replace(/[^01]/g, ''))}
                placeholder="1010"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre binaire 2:</label>
              <input
                type="text"
                value={binaryInput2}
                onChange={(e) => setBinaryInput2(e.target.value.replace(/[^01]/g, ''))}
                placeholder="1100"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Addition:</span>
              <p className="text-lg font-mono text-green-600">
                {numberBaseConversions.binaryAdd(binaryInput1, binaryInput2)}
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">AND:</span>
              <p className="text-lg font-mono text-blue-600">
                {numberBaseConversions.bitwiseAND(binaryInput1, binaryInput2)}
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">OR:</span>
              <p className="text-lg font-mono text-purple-600">
                {numberBaseConversions.bitwiseOR(binaryInput1, binaryInput2)}
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">XOR:</span>
              <p className="text-lg font-mono text-orange-600">
                {numberBaseConversions.bitwiseXOR(binaryInput1, binaryInput2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Nombres premiers */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Target className="w-5 h-5 text-white" />
          </span>
          Nombres premiers
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre à tester:
            </label>
            <input
              type="number"
              value={primeInput}
              onChange={(e) => setPrimeInput(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Test de primalité:</span>
              <p className={`text-lg font-semibold ${isPrime(primeNum) ? 'text-green-600' : 'text-red-600'}`}>
                {isPrime(primeNum) ? 'Premier' : 'Non premier'}
              </p>
            </div>
            
            {!isPrime(primeNum) && primeNum > 1 && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <span className="text-sm font-medium text-gray-600">Factorisation:</span>
                <p className="text-lg font-mono text-blue-600">
                  {primeFactorization(primeNum).join(' × ')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};