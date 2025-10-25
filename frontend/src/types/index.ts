/**
 * Type definitions for TuringMind frontend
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

export interface TapeSnapshot {
  cells: string[];
  headPosition: number;
}

export interface SimulationStep {
  stepNumber: number;
  currentState: string;
  readSymbol: string;
  tapeSnapshot: TapeSnapshot;
  transition?: Transition;
  newState?: string;
  action?: string;
  halted: boolean;
  haltReason?: string;
}

export interface SimulationResult {
  steps: SimulationStep[];
  halted: boolean;
  haltReason: string;
  totalSteps: number;
  finalState: string;
  finalTape: TapeSnapshot;
}

export interface SimulationRequest {
  machine: TuringMachine;
  input: string;
  maxSteps?: number;
}

export interface AnalysisResult {
  warnings: string[];
  suggestions: string[];
  metrics: Record<string, any>;
}

export interface AnalysisRequest {
  machine: TuringMachine;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface ValidationRequest {
  machine: TuringMachine;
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

// AI Service interfaces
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

// WebSocket message types
export interface WebSocketMessage {
  type: 'simulation_step' | 'simulation_complete' | 'error' | 'status';
  data: any;
  timestamp: number;
}

export interface SimulationStepMessage extends WebSocketMessage {
  type: 'simulation_step';
  data: SimulationStep;
}

export interface SimulationCompleteMessage extends WebSocketMessage {
  type: 'simulation_complete';
  data: SimulationResult;
}

export interface ErrorMessage extends WebSocketMessage {
  type: 'error';
  data: {
    message: string;
    code?: string;
  };
}

export interface StatusMessage extends WebSocketMessage {
  type: 'status';
  data: {
    message: string;
    progress?: number;
  };
}

// UI State interfaces
export interface MachineEditorState {
  machine: TuringMachine;
  selectedState: string | null;
  selectedTransition: Transition | null;
  isEditing: boolean;
  validationErrors: string[];
}

export interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
  input: string;
  result: SimulationResult | null;
  error: string | null;
}

export interface AIAssistantState {
  isOpen: boolean;
  messages: AIMessage[];
  isLoading: boolean;
  currentQuery: string;
}

export interface AIMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Component props interfaces
export interface TapeVisualizerProps {
  tape: TapeSnapshot;
  isAnimating?: boolean;
  className?: string;
}

export interface StateDiagramProps {
  machine: TuringMachine;
  selectedState?: string;
  onStateSelect?: (stateId: string) => void;
  onTransitionSelect?: (transition: Transition) => void;
  className?: string;
}

export interface SimulationControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  canStep: boolean;
  onRun: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onOptimize: () => void;
  className?: string;
}

export interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (message: string) => void;
  messages: AIMessage[];
  isLoading: boolean;
  className?: string;
}
