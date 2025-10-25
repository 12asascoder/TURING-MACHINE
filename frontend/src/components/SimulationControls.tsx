import React from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Zap,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { SimulationControlsProps } from '../types';

export default function SimulationControls({
  isRunning,
  isPaused,
  canStep,
  onRun,
  onPause,
  onStep,
  onReset,
  onOptimize,
  className = ''
}: SimulationControlsProps) {
  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Simulation Controls</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
          <span className="text-sm text-slate-600">
            {isRunning ? 'Running' : isPaused ? 'Paused' : 'Stopped'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Main controls */}
        <div className="flex items-center space-x-2">
          {!isRunning ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRun}
              className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
            >
              <Play className="w-4 h-4" />
              <span>Run</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPause}
              className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStep}
            disabled={!canStep}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md ${
              canStep
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
            <span>Step</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="flex items-center space-x-2 bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
          >
            <Square className="w-4 h-4" />
            <span>Reset</span>
          </motion.button>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-slate-300"></div>

        {/* AI controls */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOptimize}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <Zap className="w-4 h-4" />
          <span>AI Optimize</span>
        </motion.button>
      </div>

      {/* Status indicators */}
      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Ready</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Step Mode</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span>AI Enhanced</span>
          </div>
        </div>
        
        <div className="text-xs text-slate-400">
          Use WebSocket for real-time simulation
        </div>
      </div>
    </div>
  );
}
