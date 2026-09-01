import React, { useState } from 'react';
import { Brain, Infinity as InfinityIcon, TrendingUp } from 'lucide-react';
import { generateFibonacci, generateArithmeticSequence } from '../utils/mathUtils';

export const BonusSection: React.FC = () => {
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [fibCount, setFibCount] = useState(10);
  const [seqFirst, setSeqFirst] = useState(1);
  const [seqDiff, setSeqDiff] = useState(2);
  const [seqCount, setSeqCount] = useState(10);

  // Génération de questions de calcul mental
  const generateQuestion = () => {
    const operations = ['+', '-', '×'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let a = Math.floor(Math.random() * 20) + 1;
    let b = Math.floor(Math.random() * 20) + 1;
    
    if (op === '-' && a < b) {
      [a, b] = [b, a]; // S'assurer que le résultat est positif
    }
    
    let answer = 0;
    switch (op) {
      case '+': answer = a + b; break;
      case '-': answer = a - b; break;
      case '×': answer = a * b; break;
    }
    
    return { question: `${a} ${op} ${b}`, answer };
  };

  const [quiz] = useState(() => Array.from({ length: 10 }, generateQuestion));
  const currentQ = quiz[currentQuestion];

  const submitAnswer = () => {
    if (parseInt(userAnswer) === currentQ.answer) {
      setQuizScore(quizScore + 1);
    }
    
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setUserAnswer('');
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setQuizScore(0);
    setUserAnswer('');
  };

  const fibonacci = generateFibonacci(fibCount);
  const arithmeticSeq = generateArithmeticSequence(seqFirst, seqDiff, seqCount);

  return (
    <div className="space-y-6">
      {/* Quiz de calcul mental */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <Brain className="w-5 h-5 text-white" />
          </span>
          Quiz de calcul mental
        </h2>
        
        {currentQuestion < quiz.length ? (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">
                Question {currentQuestion + 1} sur {quiz.length} | Score: {quizScore}/{currentQuestion}
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-4">
                {currentQ.question} = ?
              </div>
              
              <div className="flex items-center justify-center gap-3">
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && submitAnswer()}
                  className="w-32 px-3 py-2 text-center text-xl border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="?"
                />
                <button
                  onClick={submitAnswer}
                  disabled={!userAnswer}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Valider
                </button>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-3xl font-bold text-green-600">
              Quiz terminé !
            </div>
            <div className="text-xl text-gray-700">
              Score final: {quizScore}/{quiz.length} ({Math.round((quizScore / quiz.length) * 100)}%)
            </div>
            <button
              onClick={resetQuiz}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Nouveau quiz
            </button>
          </div>
        )}
      </div>

      {/* Suite de Fibonacci */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <InfinityIcon className="w-5 h-5 text-white" />
          </span>
          Suite de Fibonacci
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de termes:
            </label>
            <input
              type="number"
              value={fibCount}
              onChange={(e) => setFibCount(parseInt(e.target.value) || 1)}
              min="1"
              max="50"
              className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg">
            <div className="flex flex-wrap gap-2">
              {fibonacci.map((num, index) => (
                <span
                  key={index}
                  className="inline-block bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full font-mono text-sm"
                >
                  {num}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Suite arithmétique */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
            <TrendingUp className="w-5 h-5 text-white" />
          </span>
          Suite arithmétique
        </h2>
        
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Premier terme:</label>
              <input
                type="number"
                value={seqFirst}
                onChange={(e) => setSeqFirst(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Raison:</label>
              <input
                type="number"
                value={seqDiff}
                onChange={(e) => setSeqDiff(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de termes:</label>
              <input
                type="number"
                value={seqCount}
                onChange={(e) => setSeqCount(parseInt(e.target.value) || 1)}
                min="1"
                max="50"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div className="flex flex-wrap gap-2">
              {arithmeticSeq.map((num, index) => (
                <span
                  key={index}
                  className="inline-block bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-mono text-sm"
                >
                  {num}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            <p>Formule: uₙ = {seqFirst} + {seqDiff} × (n - 1)</p>
          </div>
        </div>
      </div>
    </div>
  );
};