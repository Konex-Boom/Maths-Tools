export interface QuadraticEquation {
  a: number;
  b: number;
  c: number;
}

export interface QuadraticSolution {
  discriminant: number;
  roots: {
    real: number[];
    complex: { real: number; imaginary: number }[];
  };
  factorizedForm: string;
}

export interface LinearSystem2x2 {
  a1: number; b1: number; c1: number;
  a2: number; b2: number; c2: number;
}

export interface LinearSystem3x3 {
  a1: number; b1: number; c1: number; d1: number;
  a2: number; b2: number; c2: number; d2: number;
  a3: number; b3: number; c3: number; d3: number;
}

export interface StatisticalData {
  values: number[];
  mean: number;
  median: number;
  variance: number;
  standardDeviation: number;
}

export interface ConversionUnit {
  name: string;
  symbol: string;
  factor: number;
}

export type TabType = 'algebra' | 'arithmetic' | 'calculator' | 'statistics' | 'conversions' | 'bonus';