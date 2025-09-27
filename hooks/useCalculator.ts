import { useState } from 'react';
import { ButtonType } from '../types';
import type { ButtonConfig } from '../types';

const useCalculator = () => {
  const [expression, setExpression] = useState<string>('0');
  const [history, setHistory] = useState<string>('');
  const [ans, setAns] = useState<string>('0');
  const [isResult, setIsResult] = useState<boolean>(false);
  const [shiftActive, setShiftActive] = useState<boolean>(false);
  const [memory, setMemory] = useState<number>(0);
  const [angleMode, setAngleMode] = useState<'deg' | 'rad' | 'grad'>('deg');

  const factorial = (n: number): number => {
    if (n < 0 || n % 1 !== 0) return NaN;
    if (n > 170) return Infinity;
    if (n === 0) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const calculate = () => {
    if (expression.trim() === '' || expression === 'Error') return;
    
    setHistory(expression + '=');
    let processedExpression = expression
      .replace(/π/g, 'Math.PI')
      .replace(/e/g, 'Math.E')
      .replace(/√\(/g, 'Math.sqrt(')
      .replace(/³√\(/g, 'Math.cbrt(')
      .replace(/Ans/g, `(${ans})`)
      .replace(/%/g, '/100')
      .replace(/\^/g, '**');
      
    if (angleMode === 'deg') {
        processedExpression = processedExpression
            .replace(/sin\(/g, 'Math.sin(Math.PI/180*')
            .replace(/cos\(/g, 'Math.cos(Math.PI/180*')
            .replace(/tan\(/g, 'Math.tan(Math.PI/180*')
            .replace(/sin⁻¹\(/g, '(180/Math.PI)*Math.asin(')
            .replace(/cos⁻¹\(/g, '(180/Math.PI)*Math.acos(')
            .replace(/tan⁻¹\(/g, '(180/Math.PI)*Math.atan(');
    } else if (angleMode === 'rad') {
        processedExpression = processedExpression
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/sin⁻¹\(/g, 'Math.asin(')
            .replace(/cos⁻¹\(/g, 'Math.acos(')
            .replace(/tan⁻¹\(/g, 'Math.atan(');
    } else { // grad
        processedExpression = processedExpression
            .replace(/sin\(/g, 'Math.sin(Math.PI/200*')
            .replace(/cos\(/g, 'Math.cos(Math.PI/200*')
            .replace(/tan\(/g, 'Math.tan(Math.PI/200*')
            .replace(/sin⁻¹\(/g, '(200/Math.PI)*Math.asin(')
            .replace(/cos⁻¹\(/g, '(200/Math.PI)*Math.acos(')
            .replace(/tan⁻¹\(/g, '(200/Math.PI)*Math.atan(');
    }
    
    processedExpression = processedExpression
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(');

    processedExpression = processedExpression.replace(/(\d+\.?\d*)!/g, (_, numStr) => {
        const num = parseFloat(numStr);
        return factorial(num).toString();
    });

    try {
      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + processedExpression)();
      if (typeof result !== 'number' || !isFinite(result)) {
          throw new Error("Invalid result");
      }
      const resultStr = parseFloat(result.toPrecision(15)).toString();
      setExpression(resultStr);
      setAns(resultStr);
      setIsResult(true);
    } catch (error) {
      setExpression('Error');
      setIsResult(true);
    }
  };

  const handleButtonClick = (button: ButtonConfig) => {
    const { value, type, shiftValue } = button;

    const effectiveValue = shiftActive && shiftValue ? shiftValue : value;
    const effectiveType = type;

    if (effectiveType === ButtonType.SHIFT) {
      setShiftActive(prev => !prev);
      return;
    }
    
    let needsShiftReset = true;
    
    if (expression === 'Error') {
        setExpression('0');
        setIsResult(false);
    }

    switch(effectiveValue) {
      case 'AC':
        setExpression('0');
        setHistory('');
        setIsResult(false);
        break;
      case 'DEL':
        if (isResult) {
          setExpression('0');
          setIsResult(false);
        } else {
          setExpression(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
        }
        break;
      case '=':
        calculate();
        break;
      case 'DRG':
        setAngleMode(prev => prev === 'deg' ? 'rad' : (prev === 'rad' ? 'grad' : 'deg'));
        break;
      case 'M+':
        try {
          const currentVal = new Function('return ' + expression)();
          if (typeof currentVal === 'number' && isFinite(currentVal)) {
            setMemory(prev => prev + currentVal);
          }
        } catch(e) { /* ignore if expression not evaluatable */ }
        break;
      case 'MR':
        const memStr = memory.toString();
        if (isResult || expression === '0') setExpression(memStr);
        else setExpression(prev => prev + memStr);
        setIsResult(false);
        break;
      case 'MC':
        setMemory(0);
        break;
      default:
        if (isResult) {
          if (effectiveType === ButtonType.OPERATOR) {
            setExpression(prev => prev + effectiveValue);
          } else {
            setExpression(effectiveValue);
          }
          setIsResult(false);
        } else {
          if (expression === '0' && effectiveType !== ButtonType.OPERATOR && effectiveValue !== '.') {
            setExpression(effectiveValue);
          } else {
            setExpression(prev => prev + effectiveValue);
          }
        }
    }

    if (needsShiftReset) {
      setShiftActive(false);
    }
  };

  return { expression, history, handleButtonClick, shiftActive, angleMode, hasMemory: memory !== 0 };
};

export default useCalculator;
