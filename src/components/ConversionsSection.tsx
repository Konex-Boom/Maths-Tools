import React, { useState } from 'react';
import { Ruler, Scale, Thermometer, Binary } from 'lucide-react';
import { lengthUnits, massUnits, convertUnit, convertTemperature } from '../utils/conversionUtils';
import { numberBaseConversions } from '../utils/conversionUtils';

export const ConversionsSection: React.FC = () => {
  const [lengthValue, setLengthValue] = useState('100');
  const [lengthFromUnit, setLengthFromUnit] = useState(0);
  const [lengthToUnit, setLengthToUnit] = useState(1);
  
  const [massValue, setMassValue] = useState('1');
  const [massFromUnit, setMassFromUnit] = useState(0);
  const [massToUnit, setMassToUnit] = useState(1);
  
  const [tempValue, setTempValue] = useState('20');
  const [tempFromUnit, setTempFromUnit] = useState('celsius');
  const [tempToUnit, setTempToUnit] = useState('fahrenheit');

  const [baseValue, setBaseValue] = useState('255');
  const [baseFrom, setBaseFrom] = useState('decimal');

  const lengthResult = convertUnit(
    parseFloat(lengthValue) || 0,
    lengthUnits[lengthFromUnit],
    lengthUnits[lengthToUnit]
  );

  const massResult = convertUnit(
    parseFloat(massValue) || 0,
    massUnits[massFromUnit],
    massUnits[massToUnit]
  );

  const tempResult = convertTemperature(
    parseFloat(tempValue) || 0,
    tempFromUnit,
    tempToUnit
  );

  const getBaseConversion = (value: string, from: string) => {
    const num = parseInt(value) || 0;
    
    switch (from) {
      case 'decimal':
        return {
          binary: numberBaseConversions.decimalToBinary(num),
          hex: numberBaseConversions.decimalToHex(num),
          decimal: value
        };
      case 'binary': {
        const decimal = numberBaseConversions.binaryToDecimal(value);
        return {
          binary: value,
          hex: numberBaseConversions.decimalToHex(decimal),
          decimal: decimal.toString()
        };
      }
      case 'hex': {
        const decimalFromHex = numberBaseConversions.hexToDecimal(value);
        return {
          binary: numberBaseConversions.decimalToBinary(decimalFromHex),
          hex: value,
          decimal: decimalFromHex.toString()
        };
      }
      default:
        return { binary: '', hex: '', decimal: '' };
    }
  };

  const baseConversions = getBaseConversion(baseValue, baseFrom);

  return (
    <div className="space-y-6">
      {/* Conversions d'unités - Longueur */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Ruler className="w-5 h-5 text-white" />
          </span>
          Conversion de longueur
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Valeur:</label>
            <input
              type="number"
              value={lengthValue}
              onChange={(e) => setLengthValue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">De:</label>
            <select
              value={lengthFromUnit}
              onChange={(e) => setLengthFromUnit(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {lengthUnits.map((unit, index) => (
                <option key={index} value={index}>{unit.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vers:</label>
            <select
              value={lengthToUnit}
              onChange={(e) => setLengthToUnit(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {lengthUnits.map((unit, index) => (
                <option key={index} value={index}>{unit.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-4 bg-blue-50 p-4 rounded-lg">
          <p className="text-lg">
            <span className="font-semibold">{lengthValue} {lengthUnits[lengthFromUnit].symbol}</span>
            <span className="mx-2">=</span>
            <span className="font-semibold text-blue-600">{lengthResult.toFixed(6)} {lengthUnits[lengthToUnit].symbol}</span>
          </p>
        </div>
      </div>

      {/* Conversions d'unités - Masse */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Scale className="w-5 h-5 text-white" />
          </span>
          Conversion de masse
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Valeur:</label>
            <input
              type="number"
              value={massValue}
              onChange={(e) => setMassValue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">De:</label>
            <select
              value={massFromUnit}
              onChange={(e) => setMassFromUnit(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {massUnits.map((unit, index) => (
                <option key={index} value={index}>{unit.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vers:</label>
            <select
              value={massToUnit}
              onChange={(e) => setMassToUnit(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {massUnits.map((unit, index) => (
                <option key={index} value={index}>{unit.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-4 bg-green-50 p-4 rounded-lg">
          <p className="text-lg">
            <span className="font-semibold">{massValue} {massUnits[massFromUnit].symbol}</span>
            <span className="mx-2">=</span>
            <span className="font-semibold text-green-600">{massResult.toFixed(6)} {massUnits[massToUnit].symbol}</span>
          </p>
        </div>
      </div>

      {/* Conversion de température */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Thermometer className="w-5 h-5 text-white" />
          </span>
          Conversion de température
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Valeur:</label>
            <input
              type="number"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">De:</label>
            <select
              value={tempFromUnit}
              onChange={(e) => setTempFromUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
              <option value="kelvin">Kelvin (K)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vers:</label>
            <select
              value={tempToUnit}
              onChange={(e) => setTempToUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
              <option value="kelvin">Kelvin (K)</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 bg-orange-50 p-4 rounded-lg">
          <p className="text-lg">
            <span className="font-semibold">{tempValue}° {tempFromUnit}</span>
            <span className="mx-2">=</span>
            <span className="font-semibold text-orange-600">{tempResult.toFixed(2)}° {tempToUnit}</span>
          </p>
        </div>
      </div>

      {/* Conversion de bases numériques */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Binary className="w-5 h-5 text-white" />
          </span>
          Conversion de bases numériques
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Valeur:</label>
                <input
                  type="text"
                  value={baseValue}
                  onChange={(e) => setBaseValue(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Base source:</label>
                <select
                  value={baseFrom}
                  onChange={(e) => setBaseFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="decimal">Décimal</option>
                  <option value="binary">Binaire</option>
                  <option value="hex">Hexadécimal</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Décimal:</span>
              <p className="text-lg font-mono text-blue-600">{baseConversions.decimal}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Binaire:</span>
              <p className="text-lg font-mono text-green-600">{baseConversions.binary}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="text-sm font-medium text-gray-600">Hexadécimal:</span>
              <p className="text-lg font-mono text-purple-600">{baseConversions.hex}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};