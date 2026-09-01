import type { QuadraticEquation, QuadraticSolution, LinearSystem2x2, LinearSystem3x3, StatisticalData } from '../types/mathTypes';

export const solveQuadratic = (eq: QuadraticEquation): QuadraticSolution => {
  const { a, b, c } = eq;
  const discriminant = b * b - 4 * a * c;
  
  const roots: { real: number[]; complex: { real: number; imaginary: number }[] } = {
    real: [],
    complex: []
  };

  if (discriminant > 0) {
    const sqrt = Math.sqrt(discriminant);
    roots.real = [
      (-b + sqrt) / (2 * a),
      (-b - sqrt) / (2 * a)
    ];
  } else if (discriminant === 0) {
    roots.real = [-b / (2 * a)];
  } else {
    const realPart = -b / (2 * a);
    const imaginaryPart = Math.sqrt(-discriminant) / (2 * a);
    roots.complex = [
      { real: realPart, imaginary: imaginaryPart },
      { real: realPart, imaginary: -imaginaryPart }
    ];
  }

  const factorizedForm = discriminant >= 0 && roots.real.length > 0
    ? `${a}(x - ${roots.real[0].toFixed(2)})${roots.real.length > 1 ? `(x - ${roots.real[1].toFixed(2)})` : '²'}`
    : `${a}x² + ${b}x + ${c}`;

  return { discriminant, roots, factorizedForm };
};

export const solveLinearSystem2x2 = (system: LinearSystem2x2) => {
  const { a1, b1, c1, a2, b2, c2 } = system;
  const det = a1 * b2 - a2 * b1;
  
  if (det === 0) {
    return { solution: null, error: "Système sans solution unique (déterminant = 0)" };
  }
  
  const x = (c1 * b2 - c2 * b1) / det;
  const y = (a1 * c2 - a2 * c1) / det;
  
  return { solution: { x, y }, error: null };
};

export const solveLinearSystem3x3 = (system: LinearSystem3x3) => {
  const { a1, b1, c1, d1, a2, b2, c2, d2, a3, b3, c3, d3 } = system;
  
  // Méthode de Cramer
  const det = a1 * (b2 * c3 - b3 * c2) - b1 * (a2 * c3 - a3 * c2) + c1 * (a2 * b3 - a3 * b2);
  
  if (det === 0) {
    return { solution: null, error: "Système sans solution unique (déterminant = 0)" };
  }
  
  const detX = d1 * (b2 * c3 - b3 * c2) - b1 * (d2 * c3 - d3 * c2) + c1 * (d2 * b3 - d3 * b2);
  const detY = a1 * (d2 * c3 - d3 * c2) - d1 * (a2 * c3 - a3 * c2) + c1 * (a2 * d3 - a3 * d2);
  const detZ = a1 * (b2 * d3 - b3 * d2) - b1 * (a2 * d3 - a3 * d2) + d1 * (a2 * b3 - a3 * b2);
  
  const x = detX / det;
  const y = detY / det;
  const z = detZ / det;
  
  return { solution: { x, y, z }, error: null };
};

export const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
};

export const primeFactorization = (n: number): number[] => {
  const factors: number[] = [];
  let num = n;
  
  for (let i = 2; i <= Math.sqrt(num); i++) {
    while (num % i === 0) {
      factors.push(i);
      num /= i;
    }
  }
  
  if (num > 1) {
    factors.push(num);
  }
  
  return factors;
};

export const calculateStatistics = (values: number[]): StatisticalData => {
  const sortedValues = [...values].sort((a, b) => a - b);
  const n = values.length;
  
  const mean = values.reduce((sum, val) => sum + val, 0) / n;
  
  const median = n % 2 === 0
    ? (sortedValues[n / 2 - 1] + sortedValues[n / 2]) / 2
    : sortedValues[Math.floor(n / 2)];
  
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n;
  const standardDeviation = Math.sqrt(variance);
  
  return { values, mean, median, variance, standardDeviation };
};

export const generateFibonacci = (n: number): number[] => {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  const fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
};

export const generateArithmeticSequence = (first: number, diff: number, n: number): number[] => {
  const sequence = [];
  for (let i = 0; i < n; i++) {
    sequence.push(first + i * diff);
  }
  return sequence;
};