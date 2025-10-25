/**
 * Type definitions for AI Service
 */

export interface State {
  id: string;
  name: string;
  isAccepting: boolean;
  isRejecting: boolean;
  isInitial: boolean;
}

export interface Transition {
  fromState: string;
  readSymbol: string;
  toState: string;
  writeSymbol: string;
  direction: 'L' | 'R' | 'S';
}

export interface TuringMachine {
  states: State[];
  transitions: Transition[];
  alphabet: string[];
  blankSymbol: string;
  initialState: string;
}

export interface NLPMachineRequest {
  description: string;
  alphabet?: string[];
}

export interface NLPMachineResponse {
  machine: TuringMachine;
  confidence: number;
  explanation: string;
}

export interface OptimizationRequest {
  machine: TuringMachine;
  optimizationType: 'minimize_states' | 'minimize_transitions' | 'general';
}

export interface OptimizationResponse {
  optimizedMachine: TuringMachine;
  improvements: string[];
  metrics: Record<string, any>;
}

export interface HaltingPredictionRequest {
  machine: TuringMachine;
  input: string;
}

export interface HaltingPredictionResponse {
  probability: number;
  confidence: number;
  reasoning: string;
}

export interface TransitionSuggestionRequest {
  machine: TuringMachine;
  stateId: string;
  symbol: string;
}

export interface TransitionSuggestionResponse {
  suggestions: Transition[];
  reasoning: string;
}

// Problem Solving Types
export interface ProblemSolvingRequest {
  problem: string;
  inputType?: 'string' | 'number' | 'binary' | 'unary' | 'custom';
  outputType?: 'string' | 'number' | 'boolean' | 'custom';
  constraints?: string[];
  examples?: Array<{input: string, output: string}>;
}

export interface ProblemAnalysis {
  problemType: string;
  complexity: 'simple' | 'moderate' | 'complex';
  approach: string;
  keyInsights: string[];
  challenges: string[];
  estimatedStates: number;
  estimatedTransitions: number;
}

export interface ProblemSolvingResponse {
  analysis: ProblemAnalysis;
  machine: TuringMachine;
  testCases: Array<{
    input: string;
    expectedOutput: string;
    description: string;
  }>;
  stepByStepSolution: {
    overview: string;
    phases: Array<{
      phase: string;
      description: string;
      states: string[];
      transitions: Transition[];
    }>;
    executionSteps: Array<{
      step: number;
      description: string;
      tapeState: string;
      headPosition: number;
      currentState: string;
      action: string;
    }>;
  };
  confidence: number;
  explanation: string;
  alternatives?: Array<{
    approach: string;
    machine: TuringMachine;
    pros: string[];
    cons: string[];
  }>;
}
