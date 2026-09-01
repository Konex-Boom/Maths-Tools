import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const CalculatorSection: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [angleMode, setAngleMode] = useState<'degrees' | 'radians'>('degrees');

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = performOperation(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const performOperation = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+': return firstValue + secondValue;
      case '-': return firstValue - secondValue;
      case '×': return firstValue * secondValue;
      case '÷': return firstValue / secondValue;
      case '^': return Math.pow(firstValue, secondValue);
      default: return secondValue;
    }
  };

  const calculate = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = performOperation(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const scientificOperation = (op: string) => {
    const value = parseFloat(display);
    let result = 0;

    switch (op) {
      case 'sin':
        result = angleMode === 'degrees' ? Math.sin(value * Math.PI / 180) : Math.sin(value);
        break;
      case 'cos':
        result = angleMode === 'degrees' ? Math.cos(value * Math.PI / 180) : Math.cos(value);
        break;
      case 'tan':
        result = angleMode === 'degrees' ? Math.tan(value * Math.PI / 180) : Math.tan(value);
        break;
      case 'ln':
        result = Math.log(value);
        break;
      case 'log':
        result = Math.log10(value);
        break;
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      case 'exp':
        result = Math.exp(value);
        break;
      case '1/x':
        result = 1 / value;
        break;
      case 'x²':
        result = value * value;
        break;
    }

    setDisplay(String(result));
    setWaitingForOperand(true);
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const Button: React.FC<{ 
    onClick: () => void; 
    className?: string; 
    children: React.ReactNode;
  }> = ({ onClick, className = '', children }) => (
    <button
      onClick={onClick}
      className={`h-12 rounded-lg font-semibold transition-all duration-150 hover:scale-105 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Calculator className="w-5 h-5 text-white" />
          </span>
          Calculatrice scientifique
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Affichage */}
          <div className="space-y-4">
            <div className="bg-gray-900 text-white p-4 rounded-lg">
              <div className="text-right text-2xl font-mono">{display}</div>
              {operation && (
                <div className="text-right text-sm text-gray-400">
                  {previousValue} {operation}
                </div>
              )}
            </div>

            {/* Mode d'angle */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Mode d'angle:</span>
              <button
                onClick={() => setAngleMode(angleMode === 'degrees' ? 'radians' : 'degrees')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  angleMode === 'degrees' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                DEG
              </button>
              <button
                onClick={() => setAngleMode(angleMode === 'radians' ? 'degrees' : 'radians')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  angleMode === 'radians' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                RAD
              </button>
            </div>
          </div>

          {/* Clavier */}
          <div className="grid grid-cols-4 gap-2">
            {/* Fonctions scientifiques */}
            <Button 
              onClick={() => scientificOperation('sin')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              sin
            </Button>
            <Button 
              onClick={() => scientificOperation('cos')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              cos
            </Button>
            <Button 
              onClick={() => scientificOperation('tan')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              tan
            </Button>
            <Button 
              onClick={() => scientificOperation('ln')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              ln
            </Button>

            <Button 
              onClick={() => scientificOperation('log')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              log
            </Button>
            <Button 
              onClick={() => scientificOperation('sqrt')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              √
            </Button>
            <Button 
              onClick={() => scientificOperation('x²')} 
              className="bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              x²
            </Button>
            <Button 
              onClick={() => inputOperation('^')} 
              className="bg-orange-100 text-orange-700 hover:bg-orange-200"
            >
              xʸ
            </Button>

            {/* Opérations de base */}
            <Button onClick={clear} className="bg-red-100 text-red-700 hover:bg-red-200">
              C
            </Button>
            <Button 
              onClick={() => inputOperation('÷')} 
              className="bg-orange-100 text-orange-700 hover:bg-orange-200"
            >
              ÷
            </Button>
            <Button 
              onClick={() => inputOperation('×')} 
              className="bg-orange-100 text-orange-700 hover:bg-orange-200"
            >
              ×
            </Button>
            <Button 
              onClick={() => inputOperation('-')} 
              className="bg-orange-100 text-orange-700 hover:bg-orange-200"
            >
              -
            </Button>

            {/* Chiffres */}
            {[7, 8, 9].map(num => (
              <Button 
                key={num}
                onClick={() => inputNumber(String(num))} 
                className="bg-gray-100 text-gray-800 hover:bg-gray-200"
              >
                {num}
              </Button>
            ))}
            <Button 
              onClick={() => inputOperation('+')} 
              className="bg-orange-100 text-orange-700 hover:bg-orange-200 row-span-2"
            >
              +
            </Button>

            {[4, 5, 6].map(num => (
              <Button 
                key={num}
                onClick={() => inputNumber(String(num))} 
                className="bg-gray-100 text-gray-800 hover:bg-gray-200"
              >
                {num}
              </Button>
            ))}

            {[1, 2, 3].map(num => (
              <Button 
                key={num}
                onClick={() => inputNumber(String(num))} 
                className="bg-gray-100 text-gray-800 hover:bg-gray-200"
              >
                {num}
              </Button>
            ))}
            <Button 
              onClick={calculate} 
              className="bg-blue-600 text-white hover:bg-blue-700 row-span-2"
            >
              =
            </Button>

            <Button 
              onClick={() => inputNumber('0')} 
              className="bg-gray-100 text-gray-800 hover:bg-gray-200 col-span-2"
            >
              0
            </Button>
            <Button 
              onClick={() => inputNumber('.')} 
              className="bg-gray-100 text-gray-800 hover:bg-gray-200"
            >
              .
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};