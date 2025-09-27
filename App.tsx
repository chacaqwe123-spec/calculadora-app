import React from 'react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import useCalculator from './hooks/useCalculator';

const App: React.FC = () => {
  const { 
    expression, 
    history, 
    handleButtonClick, 
    shiftActive, 
    angleMode, 
    hasMemory 
  } = useCalculator();

  return (
    <div className="min-h-screen bg-[#333] flex items-center justify-center font-['Roboto'] p-2 sm:p-4">
      <div className="w-full max-w-xs sm:max-w-sm mx-auto bg-gradient-to-b from-[#3a3a3a] to-[#2a2a2a] rounded-2xl shadow-2xl p-4 border-2 border-t-[#555] border-l-[#555] border-b-[#111] border-r-[#111]">
        {/* Top Section: Brand and Solar Panel */}
        <div className="flex justify-between items-center mb-3 text-white">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold italic" style={{fontFamily: "'Orbitron', sans-serif"}}>CASIO</h1>
            <p className="text-[10px] text-gray-400">SCIENTIFIC CALCULATOR</p>
          </div>
          <div className="w-20 h-8 bg-gradient-to-b from-[#253535] to-[#152020] rounded-sm border border-[#444] flex items-center justify-around p-1">
            <div className="w-5 h-6 bg-black/40 border-r border-gray-500"></div>
            <div className="w-5 h-6 bg-black/40 border-r border-gray-500"></div>
            <div className="w-5 h-6 bg-black/40"></div>
          </div>
        </div>
        
        <Display 
          expression={expression} 
          history={history} 
          shiftActive={shiftActive}
          angleMode={angleMode}
          hasMemory={hasMemory}
        />
        
        <div className="mt-4">
          <Keypad onButtonClick={handleButtonClick} shiftActive={shiftActive} />
        </div>

        <div className="text-center mt-3">
          <p className="text-xs text-gray-500">fx-991EX CLASSWIZ</p>
        </div>
      </div>
    </div>
  );
};

export default App;