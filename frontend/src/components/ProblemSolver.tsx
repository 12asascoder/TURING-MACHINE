import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
  Brain,
  Play,
  Loader2,
  CheckCircle,
  AlertCircle,
  Info,
  Lightbulb,
  Code,
  BookOpen,
  Zap,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  RefreshCw,
  Target,
  Clock,
  BarChart3,
  FileText,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react';
import { apiService } from '../services/api';
import { ProblemSolvingRequest, ProblemSolvingResponse, TuringMachine } from '../types';

interface ProblemSolverProps {
  onMachineGenerated?: (machine: TuringMachine) => void;
}

export default function ProblemSolver({ onMachineGenerated }: ProblemSolverProps) {
  const [problem, setProblem] = useState('');
  const [inputType, setInputType] = useState<'string' | 'number' | 'binary' | 'unary' | 'custom'>('string');
  const [outputType, setOutputType] = useState<'string' | 'number' | 'boolean' | 'custom'>('string');
  const [examples, setExamples] = useState<Array<{input: string, output: string}>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [solution, setSolution] = useState<ProblemSolvingResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  const handleSolveProblem = async () => {
    if (!problem.trim()) {
      toast.error('Please enter a problem description');
      return;
    }

    setIsLoading(true);
    try {
      const request: ProblemSolvingRequest = {
        problem: problem.trim(),
        inputType,
        outputType,
        examples: examples.length > 0 ? examples : undefined
      };

      const result = await apiService.solveProblem(request);
      setSolution(result);
      setCurrentStep(0);
      setShowDetails(false);
      
      if (onMachineGenerated) {
        onMachineGenerated(result.machine);
      }
      
      toast.success(`Problem solved! Generated ${result.machine.states.length} states and ${result.machine.transitions.length} transitions`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to solve problem');
    } finally {
      setIsLoading(false);
    }
  };

  const addExample = () => {
    setExamples([...examples, { input: '', output: '' }]);
  };

  const updateExample = (index: number, field: 'input' | 'output', value: string) => {
    const newExamples = [...examples];
    newExamples[index][field] = value;
    setExamples(newExamples);
  };

  const removeExample = (index: number) => {
    setExamples(examples.filter((_, i) => i !== index));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const exportSolution = () => {
    if (!solution) return;
    
    const exportData = {
      problem,
      solution: {
        analysis: solution.analysis,
        machine: solution.machine,
        testCases: solution.testCases,
        explanation: solution.explanation
      },
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `turing-solution-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Solution exported!');
  };

  const resetForm = () => {
    setProblem('');
    setExamples([]);
    setSolution(null);
    setCurrentStep(0);
    setShowDetails(false);
    setExpandedPhase(null);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-3 mb-4"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Problem Solver
          </h1>
        </motion.div>
        <p className="text-slate-600 text-lg">
          Describe any computational problem and watch AI generate a complete Turing Machine solution
        </p>
      </div>

      {/* Problem Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <Target className="w-5 h-5 text-blue-500" />
          <span>Problem Description</span>
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Describe your problem
            </label>
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g., Create a Turing Machine that checks if a binary string is a palindrome"
              className="w-full h-24 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Input Type
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="binary">Binary</option>
                <option value="unary">Unary</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Output Type
              </label>
              <select
                value={outputType}
                onChange={(e) => setOutputType(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="boolean">Boolean</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          {/* Examples Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-700">
                Examples (Optional)
              </label>
              <button
                onClick={addExample}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
              >
                <span>+ Add Example</span>
              </button>
            </div>
            
            <div className="space-y-2">
              {examples.map((example, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Input"
                    value={example.input}
                    onChange={(e) => updateExample(index, 'input', e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="flex items-center text-slate-500">→</span>
                  <input
                    type="text"
                    placeholder="Expected Output"
                    value={example.output}
                    onChange={(e) => updateExample(index, 'output', e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => removeExample(index)}
                    className="px-2 py-2 text-red-600 hover:text-red-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={handleSolveProblem}
              disabled={isLoading || !problem.trim()}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Solving...</span>
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5" />
                  <span>Generate Solution</span>
                </>
              )}
            </button>
            
            {solution && (
              <button
                onClick={resetForm}
                className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 flex items-center space-x-2"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Solution Display */}
      <AnimatePresence>
        {solution && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Analysis Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Problem Analysis</span>
                </h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500">Confidence:</span>
                  <div className="w-20 bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${solution.confidence * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{Math.round(solution.confidence * 100)}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-600 font-medium">Problem Type</div>
                  <div className="text-lg font-semibold text-blue-800">{solution.analysis.problemType}</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-purple-600 font-medium">Complexity</div>
                  <div className="text-lg font-semibold text-purple-800 capitalize">{solution.analysis.complexity}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-green-600 font-medium">Approach</div>
                  <div className="text-lg font-semibold text-green-800">{solution.analysis.approach}</div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">Key Insights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.analysis.keyInsights.map((insight, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {insight}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">Challenges:</h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.analysis.challenges.map((challenge, index) => (
                      <span key={index} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                        {challenge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step-by-Step Solution */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-indigo-500" />
                  <span>Step-by-Step Solution</span>
                </h2>
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800"
                >
                  <span>{showDetails ? 'Hide' : 'Show'} Details</span>
                  {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="mb-4">
                <p className="text-slate-600">{solution.stepByStepSolution.overview}</p>
              </div>

              {/* Phases */}
              <div className="space-y-4">
                {solution.stepByStepSolution.phases.map((phase, index) => (
                  <div key={index} className="border border-slate-200 rounded-lg">
                    <button
                      onClick={() => setExpandedPhase(expandedPhase === index ? null : index)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-slate-50"
                    >
                      <div>
                        <h3 className="font-medium text-slate-800">{phase.phase}</h3>
                        <p className="text-sm text-slate-600">{phase.description}</p>
                      </div>
                      {expandedPhase === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                    
                    <AnimatePresence>
                      {expandedPhase === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 pb-4"
                        >
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-medium text-slate-700 mb-2">States:</h4>
                              <div className="flex flex-wrap gap-2">
                                {phase.states.map((state, stateIndex) => (
                                  <span key={stateIndex} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                                    {state}
                                  </span>
                                ))}
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-medium text-slate-700 mb-2">Transitions:</h4>
                              <div className="space-y-1">
                                {phase.transitions.map((transition, transIndex) => (
                                  <div key={transIndex} className="text-sm text-slate-600 font-mono bg-slate-50 p-2 rounded">
                                    δ({transition.fromState}, {transition.readSymbol}) = ({transition.toState}, {transition.writeSymbol}, {transition.direction})
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Execution Steps */}
              {showDetails && (
                <div className="mt-6">
                  <h3 className="font-medium text-slate-700 mb-3">Execution Steps:</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {solution.stepByStepSolution.executionSteps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {step.step}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-slate-800">{step.description}</div>
                          <div className="text-sm text-slate-600 font-mono">{step.action}</div>
                        </div>
                        <div className="text-sm text-slate-500">
                          State: {step.currentState}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Test Cases */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                <Code className="w-5 h-5 text-green-500" />
                <span>Test Cases</span>
              </h2>
              
              <div className="space-y-3">
                {solution.testCases.map((testCase, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border border-slate-200 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-800">{testCase.description}</div>
                      <div className="text-sm text-slate-600">
                        Input: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{testCase.input}</span>
                        <span className="mx-2">→</span>
                        Output: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{testCase.expectedOutput}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(`${testCase.input} → ${testCase.expectedOutput}`)}
                      className="p-2 text-slate-500 hover:text-slate-700"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={exportSolution}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                <Download className="w-4 h-4" />
                <span>Export Solution</span>
              </button>
              
              <button
                onClick={() => copyToClipboard(JSON.stringify(solution.machine, null, 2))}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Machine JSON</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
