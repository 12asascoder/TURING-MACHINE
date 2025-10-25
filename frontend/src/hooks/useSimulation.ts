import { useState, useEffect, useCallback } from 'react';
import { TuringMachine, SimulationResult, SimulationStep } from '../types';
import { apiService } from '../services/api';
import { wsService } from '../services/websocket';

/**
 * Hook for managing Turing Machine simulation
 */
export function useSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [steps, setSteps] = useState<SimulationStep[]>([]);

  // WebSocket event handlers
  useEffect(() => {
    const handleSimulationStep = (step: SimulationStep) => {
      setSteps(prev => [...prev, step]);
      setCurrentStep(step.stepNumber);
    };

    const handleSimulationComplete = (simulationResult: SimulationResult) => {
      setResult(simulationResult);
      setTotalSteps(simulationResult.totalSteps);
      setIsRunning(false);
      setIsPaused(false);
    };

    const handleSimulationError = (errorData: { message: string }) => {
      setError(errorData.message);
      setIsRunning(false);
      setIsPaused(false);
    };

    const handleConnected = () => {
      console.log('WebSocket connected for simulation');
    };

    const handleDisconnected = () => {
      console.log('WebSocket disconnected for simulation');
      setIsRunning(false);
      setIsPaused(false);
    };

    // Register event listeners
    wsService.on('simulation_step', handleSimulationStep);
    wsService.on('simulation_complete', handleSimulationComplete);
    wsService.on('simulation_error', handleSimulationError);
    wsService.on('connected', handleConnected);
    wsService.on('disconnected', handleDisconnected);

    // Connect WebSocket
    wsService.connect();

    // Cleanup
    return () => {
      wsService.off('simulation_step', handleSimulationStep);
      wsService.off('simulation_complete', handleSimulationComplete);
      wsService.off('simulation_error', handleSimulationError);
      wsService.off('connected', handleConnected);
      wsService.off('disconnected', handleDisconnected);
    };
  }, []);

  /**
   * Run simulation with WebSocket
   */
  const runSimulation = useCallback(async (machine: TuringMachine, inputString: string) => {
    try {
      setError(null);
      setSteps([]);
      setCurrentStep(0);
      setTotalSteps(0);
      setResult(null);
      setIsRunning(true);
      setIsPaused(false);
      setInput(inputString);

      if (!wsService.isConnected()) {
        throw new Error('WebSocket not connected');
      }

      wsService.startSimulation({
        machine,
        input: inputString,
        maxSteps: 1000
      });

    } catch (err: any) {
      setError(err.message);
      setIsRunning(false);
      setIsPaused(false);
    }
  }, []);

  /**
   * Run simulation with HTTP API (fallback)
   */
  const runSimulationHTTP = useCallback(async (machine: TuringMachine, inputString: string) => {
    try {
      setError(null);
      setSteps([]);
      setCurrentStep(0);
      setTotalSteps(0);
      setResult(null);
      setIsRunning(true);
      setIsPaused(false);
      setInput(inputString);

      const simulationResult = await apiService.simulate({
        machine,
        input: inputString,
        maxSteps: 1000
      });

      setResult(simulationResult);
      setSteps(simulationResult.steps);
      setTotalSteps(simulationResult.totalSteps);
      setCurrentStep(simulationResult.totalSteps);
      setIsRunning(false);
      setIsPaused(false);

    } catch (err: any) {
      setError(err.message);
      setIsRunning(false);
      setIsPaused(false);
    }
  }, []);

  /**
   * Pause simulation
   */
  const pauseSimulation = useCallback(() => {
    setIsPaused(true);
    // Note: WebSocket doesn't support pause, so this is mainly for UI state
  }, []);

  /**
   * Resume simulation
   */
  const resumeSimulation = useCallback(() => {
    setIsPaused(false);
    // Note: WebSocket doesn't support resume, so this is mainly for UI state
  }, []);

  /**
   * Reset simulation
   */
  const resetSimulation = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStep(0);
    setTotalSteps(0);
    setSteps([]);
    setResult(null);
    setError(null);
    setInput('');
  }, []);

  /**
   * Step through simulation manually
   */
  const stepSimulation = useCallback(async (machine: TuringMachine, inputString: string) => {
    try {
      setError(null);
      
      if (steps.length === 0) {
        // Start new simulation
        const simulationResult = await apiService.simulate({
          machine,
          input: inputString,
          maxSteps: 1
        });
        
        if (simulationResult.steps.length > 0) {
          setSteps(simulationResult.steps);
          setCurrentStep(1);
          setTotalSteps(1);
          setInput(inputString);
        }
      } else {
        // Continue from current step
        // This would require a more sophisticated API endpoint
        // For now, we'll simulate by running the full simulation and taking the next step
        const simulationResult = await apiService.simulate({
          machine,
          input: inputString,
          maxSteps: steps.length + 1
        });
        
        if (simulationResult.steps.length > steps.length) {
          setSteps(simulationResult.steps);
          setCurrentStep(simulationResult.steps.length);
          setTotalSteps(simulationResult.steps.length);
        }
      }
    } catch (err: any) {
      setError(err.message);
    }
  }, [steps]);

  return {
    // State
    isRunning,
    isPaused,
    currentStep,
    totalSteps,
    input,
    result,
    error,
    steps,
    
    // Actions
    runSimulation,
    runSimulationHTTP,
    pauseSimulation,
    resumeSimulation,
    resetSimulation,
    stepSimulation,
    
    // Computed
    canStep: !isRunning && !isPaused,
    canRun: !isRunning,
    canPause: isRunning && !isPaused,
    canResume: isPaused,
    canReset: isRunning || isPaused || steps.length > 0 || result !== null,
    progress: totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0,
    isComplete: result !== null && result.halted,
    isError: error !== null
  };
}
