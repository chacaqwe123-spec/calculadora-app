import React from 'react';

interface DisplayProps {
  expression: string;
  history: string;
  shiftActive: boolean;
  angleMode: 'deg' | 'rad' | 'grad';
  hasMemory: boolean;
}

const Display: React.FC<DisplayProps> = ({ expression, history, shiftActive, angleMode, hasMemory }) => {
  return (
    <div className="bg-[#c2d1c6] rounded-md p-2.5 border-2 border-gray-900 shadow-inner" style={{fontFamily: "'Orbitron', sans-serif"}}>
      <div className="h-5 text-gray-700 text-xs flex justify-between items-center px-1">
        <div className="flex gap-2 items-center">
            {shiftActive && <span className="font-bold text-sm">S</span>}
            {hasMemory && <span className="font-bold text-sm">M</span>}
        </div>
        <div>
            {angleMode === 'deg' && <span className="font-bold text-sm">DEG</span>}
            {angleMode === 'rad' && <span className="font-bold text-sm">RAD</span>}
            {angleMode === 'grad' && <span className="font-bold text-sm">GRA</span>}
        </div>
      </div>
      <div className="text-right h-6 text-gray-600 text-lg break-all overflow-x-auto overflow-y-hidden">
        {history}
      </div>
      <div className="text-right h-10 text-black text-4xl font-bold break-all overflow-x-auto overflow-y-hidden">
        {expression}
      </div>
    </div>
  );
};

export default Display;
