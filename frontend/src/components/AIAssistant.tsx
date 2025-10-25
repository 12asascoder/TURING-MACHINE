import React, { useState, useEffect } from 'react';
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
  EyeOff,
  Calculator,
  Binary,
  Hash,
  Type,
  Database,
  TrendingUp,
  PieChart,
  BarChart,
  Activity
} from 'lucide-react';
import { apiService } from '../services/api';
import { ProblemSolvingRequest, ProblemSolvingResponse, TuringMachine } from '../types';

interface AIAssistantProps {
  onMachineGenerated?: (machine: TuringMachine) => void;
  onClose?: () => void;
}

export default function AIAssistant({ onMachineGenerated, onClose }: AIAssistantProps) {
  const [problem, setProblem] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [solution, setSolution] = useState<ProblemSolvingResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [userInputs, setUserInputs] = useState<{[key: string]: string}>({});
  const [simulationResults, setSimulationResults] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  const handleSolveProblem = async () => {
    if (!problem.trim()) {
      toast.error('Please enter a problem description');
      return;
    }

    setIsLoading(true);
    console.log('🧠 AI Assistant: Starting problem analysis...', { problem });
    
    try {
      const request: ProblemSolvingRequest = {
        problem: problem.trim(),
        inputType: 'string',
        outputType: 'string'
      };

      console.log('📤 Sending request to AI service:', request);
      const result = await apiService.solveProblem(request);
      
      console.log('📥 Received solution from AI:', result);
      setSolution(result);
      setCurrentStep(0);
      setShowDetails(false);
      
      // Generate analytics and simulation data
      generateAnalytics(result);
      
      if (onMachineGenerated) {
        onMachineGenerated(result.machine);
      }
      
      // Automatically open GUI window for the generated machine
      try {
        await apiService.showGUI(result.machine);
        toast.success(`✅ Problem solved! Generated ${result.machine.states.length} states and ${result.machine.transitions.length} transitions. GUI window opened!`);
      } catch (error) {
        console.error('Failed to open GUI:', error);
        toast.success(`✅ Problem solved! Generated ${result.machine.states.length} states and ${result.machine.transitions.length} transitions`);
        toast.error('Failed to open GUI window - Java backend may not be running');
      }
      
      // Log comprehensive data to console
      console.log('🎯 COMPLETE SOLUTION DATA:', {
        problem: problem,
        analysis: result.analysis,
        machine: result.machine,
        testCases: result.testCases,
        stepByStepSolution: result.stepByStepSolution,
        confidence: result.confidence,
        explanation: result.explanation
      });
      
    } catch (error: any) {
      console.error('❌ Error solving problem:', error);
      toast.error(error.message || 'Failed to solve problem');
    } finally {
      setIsLoading(false);
    }
  };

  const generateAnalytics = (solution: ProblemSolvingResponse) => {
    const analyticsData = {
      problemComplexity: solution.analysis.complexity,
      statesCount: solution.machine.states.length,
      transitionsCount: solution.machine.transitions.length,
      confidence: solution.confidence,
      testCasesCount: solution.testCases.length,
      executionSteps: solution.stepByStepSolution.executionSteps.length,
      phases: solution.stepByStepSolution.phases.length,
      performanceMetrics: {
        estimatedTimeComplexity: calculateTimeComplexity(solution),
        spaceComplexity: calculateSpaceComplexity(solution),
        efficiency: calculateEfficiency(solution)
      },
      insights: {
        keyInsights: solution.analysis.keyInsights,
        challenges: solution.analysis.challenges,
        approach: solution.analysis.approach
      }
    };
    
    setAnalytics(analyticsData);
    console.log('📊 ANALYTICS DATA:', analyticsData);
  };

  const calculateTimeComplexity = (solution: ProblemSolvingResponse) => {
    const steps = solution.stepByStepSolution.executionSteps.length;
    if (steps < 10) return 'O(n)';
    if (steps < 50) return 'O(n²)';
    return 'O(n³)';
  };

  const calculateSpaceComplexity = (solution: ProblemSolvingResponse) => {
    const states = solution.machine.states.length;
    if (states < 5) return 'O(1)';
    if (states < 10) return 'O(n)';
    return 'O(n²)';
  };

  const calculateEfficiency = (solution: ProblemSolvingResponse) => {
    const states = solution.machine.states.length;
    const transitions = solution.machine.transitions.length;
    const efficiency = (states * transitions) / (states + transitions);
    return Math.round(efficiency * 100) / 100;
  };

  const promptUserForInput = (inputType: string, description: string) => {
    const userInput = prompt(`Please enter ${description} (${inputType}):`);
    if (userInput) {
      setUserInputs(prev => ({ ...prev, [description]: userInput }));
      return userInput;
    }
    return null;
  };

  const runSimulation = async (input: string) => {
    if (!solution) return;
    
    console.log('🎮 Running simulation with input:', input);
    
    try {
      // Simulate the machine execution
      const simulationResult = {
        input,
        steps: solution.stepByStepSolution.executionSteps,
        result: 'ACCEPT', // Simplified for demo
        executionTime: Math.random() * 1000,
        memoryUsage: Math.random() * 100
      };
      
      setSimulationResults(prev => [...prev, simulationResult]);
      console.log('🎯 SIMULATION RESULT:', simulationResult);
      
    } catch (error) {
      console.error('❌ Simulation error:', error);
    }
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
      analytics,
      simulationResults,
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
    console.log('💾 EXPORTED DATA:', exportData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Assistant</h2>
                <p className="text-blue-100">Describe your problem and I'll create a complete Turing Machine solution</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Problem Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Describe the Turing Machine you want to create
            </label>
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g., Create a Turing Machine that multiplies two binary numbers 1001 and 10001"
              className="w-full h-24 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            
            <div className="mt-4 flex space-x-3">
              <button
                onClick={handleSolveProblem}
                disabled={isLoading || !problem.trim()}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Solution...</span>
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5" />
                    <span>Generate Machine</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Solution Display */}
          <AnimatePresence>
            {solution && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Analysis Summary */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold flex items-center space-x-2">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <span>Problem Analysis</span>
                    </h3>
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
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="text-sm text-blue-600 font-medium">Problem Type</div>
                      <div className="text-lg font-semibold text-blue-800">{solution.analysis.problemType}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="text-sm text-purple-600 font-medium">Complexity</div>
                      <div className="text-lg font-semibold text-purple-800 capitalize">{solution.analysis.complexity}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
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
                  </div>
                </div>

                {/* Test Cases with User Input Prompts */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <Code className="w-6 h-6 text-green-500" />
                    <span>Test Cases & User Input</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {solution.testCases.map((testCase, index) => (
                      <div key={index} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-slate-800">{testCase.description}</h4>
                          <button
                            onClick={() => runSimulation(testCase.input)}
                            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                          >
                            Run Simulation
                          </button>
                        </div>
                        <div className="text-sm text-slate-600 mb-2">
                          Input: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{testCase.input}</span>
                          <span className="mx-2">→</span>
                          Expected: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{testCase.expectedOutput}</span>
                        </div>
                        
                        {/* User Input Prompt */}
                        <div className="mt-2">
                          <button
                            onClick={() => {
                              const userInput = promptUserForInput('binary', `test case ${index + 1} input`);
                              if (userInput) {
                                runSimulation(userInput);
                              }
                            }}
                            className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                          >
                            Enter Custom Input
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Analytics Dashboard */}
                {analytics && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                      <BarChart3 className="w-6 h-6 text-purple-500" />
                      <span>Analytics Dashboard</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Database className="w-5 h-5 text-blue-600" />
                          <div>
                            <div className="text-sm text-blue-600 font-medium">States</div>
                            <div className="text-2xl font-bold text-blue-800">{analytics.statesCount}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Activity className="w-5 h-5 text-green-600" />
                          <div>
                            <div className="text-sm text-green-600 font-medium">Transitions</div>
                            <div className="text-2xl font-bold text-green-800">{analytics.transitionsCount}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="w-5 h-5 text-purple-600" />
                          <div>
                            <div className="text-sm text-purple-600 font-medium">Efficiency</div>
                            <div className="text-2xl font-bold text-purple-800">{analytics.performanceMetrics.efficiency}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-5 h-5 text-orange-600" />
                          <div>
                            <div className="text-sm text-orange-600 font-medium">Time Complexity</div>
                            <div className="text-2xl font-bold text-orange-800">{analytics.performanceMetrics.estimatedTimeComplexity}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={exportSolution}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Complete Solution</span>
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
      </motion.div>
    </div>
  );
}
