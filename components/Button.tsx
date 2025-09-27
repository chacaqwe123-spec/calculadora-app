import React from 'react';
import type { ButtonConfig } from '../types';
import { ButtonType } from '../types';

interface ButtonProps {
  config: ButtonConfig;
  onClick: () => void;
  isShiftActive?: boolean;
}

const Button: React.FC<ButtonProps> = ({ config, onClick, isShiftActive }) => {
  const { label, type, className, span = 'col-span-1', shiftLabel } = config;

  const getBaseClasses = () => {
    let base = "relative h-10 rounded-md font-bold text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50 transform transition-all duration-100 border-b-4 active:border-b-2 active:translate-y-px ";

    if (type === ButtonType.SHIFT && isShiftActive) {
      return base + "bg-yellow-300 border-yellow-600 text-gray-800 focus:ring-yellow-400";
    }

    switch (type) {
      case ButtonType.NUMBER:
        return base + "bg-gray-200 hover:bg-gray-300 border-gray-400 text-gray-800 focus:ring-gray-400";
      case ButtonType.OPERATOR:
        return base + "bg-gray-400 hover:bg-gray-500 border-gray-600 text-white focus:ring-gray-500";
      case ButtonType.SCIENTIFIC:
        return base + "bg-[#4a5568] hover:bg-[#2d3748] border-[#2d3748] text-gray-200 focus:ring-gray-500";
      case ButtonType.MEMORY:
        return base + "bg-pink-600 hover:bg-pink-700 border-pink-800 text-white focus:ring-pink-400";
      case ButtonType.EQUAL:
        return base + "bg-blue-500 hover:bg-blue-600 border-blue-700 text-white focus:ring-blue-400";
      case ButtonType.CONTROL:
        return base + "bg-gray-600 hover:bg-gray-500 border-gray-800 text-gray-200 focus:ring-gray-500";
      case ButtonType.SHIFT:
        return base + "bg-yellow-500 hover:bg-yellow-600 border-yellow-700 text-black focus:ring-yellow-400";
      case ButtonType.SPECIAL:
        return base + "bg-gray-700 hover:bg-gray-600 border-gray-900 text-gray-200 focus:ring-gray-500";
      default:
        return base;
    }
  };

  const finalClassName = `${getBaseClasses()} ${span} ${className || ''}`;

  return (
    <button className={finalClassName} onClick={onClick}>
      {shiftLabel && <span className="absolute top-1 left-1.5 text-[8px] font-bold text-yellow-400">{shiftLabel}</span>}
      <span className="flex items-center justify-center h-full text-base">{label}</span>
    </button>
  );
};

export default Button;
