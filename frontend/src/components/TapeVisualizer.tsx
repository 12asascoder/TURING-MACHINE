import React from 'react';
import { motion } from 'framer-motion';
import { TapeSnapshot } from '../types';

interface TapeVisualizerProps {
  tape: TapeSnapshot;
  isAnimating?: boolean;
  className?: string;
}

export default function TapeVisualizer({ 
  tape, 
  isAnimating = false, 
  className = '' 
}: TapeVisualizerProps) {
  const { cells, headPosition } = tape;

  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Tape</h3>
        <div className="text-sm text-slate-500">
          Position: {headPosition}
        </div>
      </div>
      
      <div className="relative">
        <div className="flex items-center justify-center space-x-1 overflow-x-auto py-4">
          {cells.map((cell, index) => {
            const isHead = index === headPosition;
            
            return (
              <motion.div
                key={index}
                className={`
                  relative w-12 h-12 flex items-center justify-center text-lg font-mono font-bold
                  border-2 rounded-lg transition-all duration-300
                  ${isHead 
                    ? 'bg-blue-100 border-blue-500 text-blue-700 shadow-lg scale-110' 
                    : 'bg-slate-50 border-slate-300 text-slate-700'
                  }
                  ${cell === '_' ? 'text-slate-400' : ''}
                `}
                animate={isHead && isAnimating ? {
                  scale: [1.1, 1.2, 1.1],
                  boxShadow: [
                    '0 0 0 0 rgba(59, 130, 246, 0.4)',
                    '0 0 0 10px rgba(59, 130, 246, 0)',
                    '0 0 0 0 rgba(59, 130, 246, 0)'
                  ]
                } : {}}
                transition={{
                  duration: 0.6,
                  repeat: isHead && isAnimating ? Infinity : 0,
                  repeatDelay: 1
                }}
              >
                {cell}
                
                {/* Head indicator */}
                {isHead && (
                  <motion.div
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      HEAD
                    </div>
                    <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-500 mx-auto"></div>
                  </motion.div>
                )}
                
                {/* Cell index */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-slate-400 font-mono">
                  {index}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Tape extension indicators */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2">
          <div className="w-4 h-4 bg-slate-300 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
          </div>
        </div>
        
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2">
          <div className="w-4 h-4 bg-slate-300 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Tape content summary */}
      <div className="mt-4 text-center">
        <div className="text-sm text-slate-600">
          Content: <span className="font-mono bg-slate-100 px-2 py-1 rounded">
            {cells.join('')}
          </span>
        </div>
      </div>
    </div>
  );
}
