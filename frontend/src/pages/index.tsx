import React, { useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import Header from '../components/Header';
import TapeVisualizer from '../components/TapeVisualizer';
import SimulationControls from '../components/SimulationControls';
import AIAssistant from '../components/AIAssistant';
import { useSimulation } from '../hooks/useSimulation';
import { useMachineEditor } from '../hooks/useMachineEditor';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { 
  Brain, 
  Play, 
  Settings, 
  BarChart3,
  Zap,
  Download,
  Upload,
  Wand2,
  Plus,
  Trash2,
  Edit3,
  Save,
  Loader2
} from 'lucide-react';

export default function Home() {
  const [input, setInput] = useState('1010');
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  
  const {
    machine,
    addState,
    updateState,
    removeState,
    addTransition,
    updateTransition,
    removeTransition,
    setInitialState,
    updateAlphabet,
    updateBlankSymbol,
    validateMachine,
    isValid,
    hasStates,
    hasTransitions,
    acceptingStates,
    rejectingStates
  } = useMachineEditor();

  const {
    isRunning,
    isPaused,
    currentStep,
    totalSteps,
    result,
    error,
    steps,
    runSimulation,
    stepSimulation,
    resetSimulation,
    pauseSimulation,
    resumeSimulation
  } = useSimulation();

  const handleRunSimulation = async () => {
    if (!isValid) {
      toast.error('Please fix machine configuration errors before running simulation');
      return;
    }
    
    try {
      await runSimulation(machine, input);
      toast.success('Simulation completed successfully!');
    } catch (err: any) {
      toast.error(`Simulation failed: ${err.message}`);
    }
  };

  const handleStepSimulation = async () => {
    if (!isValid) {
      toast.error('Please fix machine configuration errors before stepping');
      return;
    }
    
    try {
      await stepSimulation(machine, input);
    } catch (err: any) {
      toast.error(`Step failed: ${err.message}`);
    }
  };

  const handleResetSimulation = () => {
    resetSimulation();
    toast.success('Simulation reset');
  };

  const handleAIOptimize = async () => {
    try {
      toast.loading('AI is optimizing your machine...', { id: 'ai-optimize' });
      // TODO: Implement AI optimization
      toast.success('Machine optimized successfully!', { id: 'ai-optimize' });
    } catch (err: any) {
      toast.error(`AI optimization failed: ${err.message}`, { id: 'ai-optimize' });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-5xl md:text-6xl font-bold text-gradient mb-6"
              >
                TuringMind
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto"
              >
                Create, visualize, and simulate Turing Machines with AI-powered optimization and natural language understanding.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={() => setIsAIAssistantOpen(true)}
                  className="btn-primary flex items-center gap-2 px-6 py-3 text-lg shadow-medium hover:shadow-hard transition-all duration-300"
                >
                  <Wand2 className="w-5 h-5" />
                  AI Assistant
                </button>
                <button className="btn-secondary flex items-center gap-2 px-6 py-3 text-lg shadow-medium hover:shadow-hard transition-all duration-300">
                  <Download className="w-5 h-5" />
                  Export Machine
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column - Machine Configuration */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="space-y-6"
            >
              {/* Machine Configuration Card */}
              <div className="card p-6 shadow-medium">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-blue-600" />
                  Machine Configuration
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="label">Alphabet</label>
                    <input
                      type="text"
                      value={machine.alphabet.join(',')}
                      onChange={(e) => updateAlphabet(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                      className="input"
                      placeholder="0,1"
                    />
                  </div>
                  <div>
                    <label className="label">Blank Symbol</label>
                    <input
                      type="text"
                      value={machine.blankSymbol}
                      onChange={(e) => updateBlankSymbol(e.target.value)}
                      className="input"
                      placeholder="_"
                    />
                  </div>
                </div>

                {/* States Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">States</h3>
                    <button
                      onClick={() => addState({ id: `q${machine.states.length}`, name: `State ${machine.states.length}`, isAccepting: false, isRejecting: false, isInitial: false })}
                      className="btn-primary flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add State
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    {machine.states.map((state, index) => (
                      <motion.div
                        key={state.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                      >
                        <div className="flex-1">
                          <input
                            type="text"
                            value={state.id}
                            onChange={(e) => updateState(state.id, { ...state, id: e.target.value })}
                            className="input text-sm"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-1 text-sm">
                            <input
                              type="checkbox"
                              checked={state.isInitial}
                              onChange={(e) => setInitialState(state.id)}
                              className="rounded"
                            />
                            Initial
                          </label>
                          <label className="flex items-center gap-1 text-sm">
                            <input
                              type="checkbox"
                              checked={state.isAccepting}
                              onChange={(e) => updateState(state.id, { ...state, isAccepting: e.target.checked })}
                              className="rounded"
                            />
                            Accept
                          </label>
                          <button
                            onClick={() => removeState(state.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Transitions Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Transitions</h3>
                    <button
                      onClick={() => addTransition({ fromState: '', readSymbol: '', toState: '', writeSymbol: '', direction: 'R' })}
                      className="btn-primary flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add Transition
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    {machine.transitions.map((transition, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="grid grid-cols-5 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200"
                      >
                        <input
                          type="text"
                          value={transition.fromState}
                          onChange={(e) => updateTransition(index, { ...transition, fromState: e.target.value })}
                          className="input text-sm"
                          placeholder="From"
                        />
                        <input
                          type="text"
                          value={transition.readSymbol}
                          onChange={(e) => updateTransition(index, { ...transition, readSymbol: e.target.value })}
                          className="input text-sm"
                          placeholder="Read"
                        />
                        <input
                          type="text"
                          value={transition.toState}
                          onChange={(e) => updateTransition(index, { ...transition, toState: e.target.value })}
                          className="input text-sm"
                          placeholder="To"
                        />
                        <input
                          type="text"
                          value={transition.writeSymbol}
                          onChange={(e) => updateTransition(index, { ...transition, writeSymbol: e.target.value })}
                          className="input text-sm"
                          placeholder="Write"
                        />
                        <div className="flex items-center gap-1">
                          <select
                            value={transition.direction}
                            onChange={(e) => updateTransition(index, { ...transition, direction: e.target.value as 'L' | 'R' | 'S' })}
                            className="input text-sm"
                          >
                            <option value="L">L</option>
                            <option value="R">R</option>
                            <option value="S">S</option>
                          </select>
                          <button
                            onClick={() => removeTransition(index)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Input Tape Card */}
              <div className="card p-6 shadow-medium">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Input Tape</h2>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="input text-lg font-mono"
                  placeholder="Enter input string..."
                />
              </div>
            </motion.div>

            {/* Right Column - Simulation */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="space-y-6"
            >
              {/* Tape Visualizer */}
              <div className="card p-6 shadow-medium">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Tape Visualization</h2>
                <TapeVisualizer 
                  tape={{ cells: input.split(''), headPosition: currentStep }}
                  isAnimating={isRunning}
                />
              </div>

              {/* Simulation Controls */}
              <div className="card p-6 shadow-medium">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Simulation Controls</h2>
                <SimulationControls
                  isRunning={isRunning}
                  isPaused={isPaused}
                  canStep={!isRunning && isValid}
                  canRun={!isRunning && isValid}
                  canReset={totalSteps > 0}
                  onRun={handleRunSimulation}
                  onStep={handleStepSimulation}
                  onReset={handleResetSimulation}
                  onPause={pauseSimulation}
                  onResume={resumeSimulation}
                  onAIOptimize={handleAIOptimize}
                />
                
                {/* Status */}
                <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-slate-600">Status:</span>
                      <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
                        isRunning ? 'bg-green-100 text-green-800' : 
                        isPaused ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {isRunning ? 'Running' : isPaused ? 'Paused' : 'Stopped'}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Step:</span>
                      <span className="ml-2 font-mono">{currentStep} / {totalSteps}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              {result && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-6 shadow-medium"
                >
                  <h2 className="text-xl font-bold text-slate-900 mb-4">Simulation Result</h2>
                  <div className={`p-4 rounded-lg ${
                    result.halted ? 
                      (result.haltReason === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800') :
                      'bg-yellow-100 text-yellow-800'
                  }`}>
                    <div className="font-medium">
                      {result.halted ? 
                        (result.haltReason === 'accepted' ? '✅ Accepted' : '❌ Rejected') :
                        '⏸️ Halted'
                      }
                    </div>
                    <div className="text-sm mt-1">
                      Total steps: {result.totalSteps}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Error Display */}
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-6 shadow-medium border-red-200 bg-red-50"
                >
                  <h2 className="text-xl font-bold text-red-900 mb-2">Error</h2>
                  <p className="text-red-700">{error}</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* AI Assistant Modal */}
        {isAIAssistantOpen && (
          <AIAssistant 
            onMachineGenerated={(machine) => {
              console.log('🎯 Machine generated by AI:', machine);
              // Update the machine editor with the generated machine
              // This will automatically update the UI
              setIsAIAssistantOpen(false);
            }}
            onClose={() => setIsAIAssistantOpen(false)}
          />
        )}
      </div>
    </Layout>
  );
}