import type { ConversionUnit } from '../types/mathTypes';

export const numberBaseConversions = {
  decimalToBinary: (decimal: number): string => decimal.toString(2),
  decimalToHex: (decimal: number): string => decimal.toString(16).toUpperCase(),
  binaryToDecimal: (binary: string): number => parseInt(binary, 2),
  hexToDecimal: (hex: string): number => parseInt(hex, 16),
  
  binaryAdd: (bin1: string, bin2: string): string => {
    const result = parseInt(bin1, 2) + parseInt(bin2, 2);
    return result.toString(2);
  },
  
  binarySubtract: (bin1: string, bin2: string): string => {
    const result = parseInt(bin1, 2) - parseInt(bin2, 2);
    return result.toString(2);
  },
  
  bitwiseAND: (bin1: string, bin2: string): string => {
    const result = parseInt(bin1, 2) & parseInt(bin2, 2);
    return result.toString(2);
  },
  
  bitwiseOR: (bin1: string, bin2: string): string => {
    const result = parseInt(bin1, 2) | parseInt(bin2, 2);
    return result.toString(2);
  },
  
  bitwiseXOR: (bin1: string, bin2: string): string => {
    const result = parseInt(bin1, 2) ^ parseInt(bin2, 2);
    return result.toString(2);
  }
};

export const lengthUnits: ConversionUnit[] = [
  { name: 'Mètres', symbol: 'm', factor: 1 },
  { name: 'Kilomètres', symbol: 'km', factor: 1000 },
  { name: 'Centimètres', symbol: 'cm', factor: 0.01 },
  { name: 'Millimètres', symbol: 'mm', factor: 0.001 },
  { name: 'Pieds', symbol: 'ft', factor: 0.3048 },
  { name: 'Pouces', symbol: 'in', factor: 0.0254 }
];

export const massUnits: ConversionUnit[] = [
  { name: 'Kilogrammes', symbol: 'kg', factor: 1 },
  { name: 'Grammes', symbol: 'g', factor: 0.001 },
  { name: 'Tonnes', symbol: 't', factor: 1000 },
  { name: 'Livres', symbol: 'lb', factor: 0.453592 },
  { name: 'Onces', symbol: 'oz', factor: 0.0283495 }
];

export const convertUnit = (value: number, fromUnit: ConversionUnit, toUnit: ConversionUnit): number => {
  return (value * fromUnit.factor) / toUnit.factor;
};

export const convertTemperature = (value: number, from: string, to: string): number => {
  let celsius = value;
  
  // Convert to Celsius first
  if (from === 'fahrenheit') {
    celsius = (value - 32) * 5 / 9;
  } else if (from === 'kelvin') {
    celsius = value - 273.15;
  }
  
  // Convert from Celsius to target
  if (to === 'fahrenheit') {
    return celsius * 9 / 5 + 32;
  } else if (to === 'kelvin') {
    return celsius + 273.15;
  }
  
  return celsius;
};