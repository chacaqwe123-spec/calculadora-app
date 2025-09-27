import React from 'react';
import Button from './Button';
import { BUTTONS } from '../constants';
// FIX: Import ButtonType to resolve the "Cannot find name 'ButtonType'" error.
import { ButtonType, type ButtonConfig } from '../types';

interface KeypadProps {
  onButtonClick: (button: ButtonConfig) => void;
  shiftActive: boolean;
}

const Keypad: React.FC<KeypadProps> = ({ onButtonClick, shiftActive }) => {
  return (
    <div className="grid grid-cols-5 gap-2">
      {BUTTONS.map((btn, index) => (
        <Button
          key={`${btn.value}-${index}`}
          config={btn}
          onClick={() => onButtonClick(btn)}
          isShiftActive={btn.type === ButtonType.SHIFT && shiftActive}
        />
      ))}
    </div>
  );
};

export default Keypad;