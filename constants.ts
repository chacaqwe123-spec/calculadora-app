import type { ButtonConfig } from './types';
import { ButtonType } from './types';

export const BUTTONS: ButtonConfig[] = [
  // Row 1
  { label: 'SHIFT', value: 'SHIFT', type: ButtonType.SHIFT },
  { label: 'ALPHA', value: 'ALPHA', type: ButtonType.SPECIAL },
  { label: 'MODE', value: 'MODE', type: ButtonType.SPECIAL, span: 'col-span-2' },
  { label: 'ON', value: 'AC', type: ButtonType.CONTROL, className: 'text-red-500'},

  // Row 2
  { label: 'x!', shiftLabel: 'x⁻¹', value: '!', shiftValue: '^(-1)', type: ButtonType.SCIENTIFIC },
  { label: '(', value: '(', type: ButtonType.SCIENTIFIC },
  { label: ')', value: ')', type: ButtonType.SCIENTIFIC },
  { label: 'M+', value: 'M+', type: ButtonType.MEMORY, shiftLabel: 'MC', shiftValue: 'MC' },
  { label: 'MR', value: 'MR', type: ButtonType.MEMORY },

  // Row 3
  { label: 'sin', shiftLabel: 'sin⁻¹', value: 'sin(', shiftValue: 'sin⁻¹(', type: ButtonType.SCIENTIFIC },
  { label: 'cos', shiftLabel: 'cos⁻¹', value: 'cos(', shiftValue: 'cos⁻¹(', type: ButtonType.SCIENTIFIC },
  { label: 'tan', shiftLabel: 'tan⁻¹', value: 'tan(', shiftValue: 'tan⁻¹(', type: ButtonType.SCIENTIFIC },
  { label: '%', value: '%', type: ButtonType.OPERATOR },
  { label: '√', shiftLabel: '³√', value: '√(', shiftValue: '³√(', type: ButtonType.SCIENTIFIC },

  // Row 4
  { label: 'x²', shiftLabel: 'x³', value: '^(2)', shiftValue: '^(3)', type: ButtonType.SCIENTIFIC },
  { label: 'xʸ', value: '^(', type: ButtonType.SCIENTIFIC },
  { label: 'log', shiftLabel: '10ˣ', value: 'log(', shiftValue: '10^(', type: ButtonType.SCIENTIFIC },
  { label: 'ln', shiftLabel: 'eˣ', value: 'ln(', shiftValue: 'e^(', type: ButtonType.SCIENTIFIC },
  { label: '(-)', value: '-', type: ButtonType.OPERATOR },
  
  // Row 5
  { label: 'π', value: 'π', type: ButtonType.SCIENTIFIC },
  { label: 'e', value: 'e', type: ButtonType.SCIENTIFIC },
  { label: 'DRG', value: 'DRG', type: ButtonType.CONTROL },
  { label: 'DEL', value: 'DEL', type: ButtonType.CONTROL, className: 'bg-orange-500 hover:bg-orange-600 active:bg-orange-700 border-orange-700 text-white' },
  { label: 'AC', value: 'AC', type: ButtonType.CONTROL, className: 'bg-red-600 hover:bg-red-700 active:bg-red-800 border-red-800 text-white' },
  
  // Numbers and basic operators
  { label: '7', value: '7', type: ButtonType.NUMBER },
  { label: '8', value: '8', type: ButtonType.NUMBER },
  { label: '9', value: '9', type: ButtonType.NUMBER },
  { label: '÷', value: '/', type: ButtonType.OPERATOR },
  
  { label: '4', value: '4', type: ButtonType.NUMBER },
  { label: '5', value: '5', type: ButtonType.NUMBER },
  { label: '6', value: '6', type: ButtonType.NUMBER },
  { label: '×', value: '*', type: ButtonType.OPERATOR },
  
  { label: '1', value: '1', type: ButtonType.NUMBER },
  { label: '2', value: '2', type: ButtonType.NUMBER },
  { label: '3', value: '3', type: ButtonType.NUMBER },
  { label: '+', value: '+', type: ButtonType.OPERATOR },
  
  { label: '0', value: '0', type: ButtonType.NUMBER },
  { label: '.', value: '.', type: ButtonType.NUMBER },
  { label: 'Ans', value: 'Ans', type: ButtonType.MEMORY },
  { label: '=', value: '=', type: ButtonType.EQUAL },
  { label: '-', value: '-', type: ButtonType.OPERATOR },
];
