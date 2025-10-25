import { useState, useCallback } from 'react';
import { TuringMachine, State, Transition } from '../types';
import { apiService } from '../services/api';

/**
 * Hook for managing Turing Machine editor state
 */
export function useMachineEditor() {
  const [machine, setMachine] = useState<TuringMachine>({
    states: [],
    transitions: [],
    alphabet: ['0', '1'],
    blankSymbol: '_',
    initialState: ''
  });
  
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedTransition, setSelectedTransition] = useState<Transition | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  /**
   * Add a new state
   */
  const addState = useCallback((state: Omit<State, 'id'>) => {
    const newState: State = {
      ...state,
      id: `q${machine.states.length}`
    };

    setMachine(prev => ({
      ...prev,
      states: [...prev.states, newState],
      initialState: prev.initialState || newState.id
    }));

    return newState.id;
  }, [machine.states.length]);

  /**
   * Update an existing state
   */
  const updateState = useCallback((stateId: string, updates: Partial<State>) => {
    setMachine(prev => ({
      ...prev,
      states: prev.states.map(state => 
        state.id === stateId ? { ...state, ...updates } : state
      )
    }));
  }, []);

  /**
   * Remove a state
   */
  const removeState = useCallback((stateId: string) => {
    setMachine(prev => ({
      ...prev,
      states: prev.states.filter(state => state.id !== stateId),
      transitions: prev.transitions.filter(
        t => t.fromState !== stateId && t.toState !== stateId
      ),
      initialState: prev.initialState === stateId ? '' : prev.initialState
    }));

    if (selectedState === stateId) {
      setSelectedState(null);
    }
  }, [selectedState]);

  /**
   * Add a new transition
   */
  const addTransition = useCallback((transition: Transition) => {
    setMachine(prev => ({
      ...prev,
      transitions: [...prev.transitions, transition]
    }));
  }, []);

  /**
   * Update an existing transition
   */
  const updateTransition = useCallback((oldTransition: Transition, newTransition: Transition) => {
    setMachine(prev => ({
      ...prev,
      transitions: prev.transitions.map(t => 
        t === oldTransition ? newTransition : t
      )
    }));
  }, []);

  /**
   * Remove a transition
   */
  const removeTransition = useCallback((transition: Transition) => {
    setMachine(prev => ({
      ...prev,
      transitions: prev.transitions.filter(t => t !== transition)
    }));

    if (selectedTransition === transition) {
      setSelectedTransition(null);
    }
  }, [selectedTransition]);

  /**
   * Set the initial state
   */
  const setInitialState = useCallback((stateId: string) => {
    setMachine(prev => ({
      ...prev,
      initialState: stateId,
      states: prev.states.map(state => ({
        ...state,
        isInitial: state.id === stateId
      }))
    }));
  }, []);

  /**
   * Update the alphabet
   */
  const updateAlphabet = useCallback((alphabet: string[]) => {
    setMachine(prev => ({
      ...prev,
      alphabet,
      transitions: prev.transitions.filter(t => 
        alphabet.includes(t.readSymbol) && alphabet.includes(t.writeSymbol)
      )
    }));
  }, []);

  /**
   * Update the blank symbol
   */
  const updateBlankSymbol = useCallback((blankSymbol: string) => {
    setMachine(prev => ({
      ...prev,
      blankSymbol
    }));
  }, []);

  /**
   * Validate the machine
   */
  const validateMachine = useCallback(async () => {
    try {
      const result = await apiService.validate({ machine });
      setValidationErrors(result.errors);
      return result.valid;
    } catch (error: any) {
      setValidationErrors([error.message]);
      return false;
    }
  }, [machine]);

  /**
   * Clear validation errors
   */
  const clearValidationErrors = useCallback(() => {
    setValidationErrors([]);
  }, []);

  /**
   * Reset the machine to empty state
   */
  const resetMachine = useCallback(() => {
    setMachine({
      states: [],
      transitions: [],
      alphabet: ['0', '1'],
      blankSymbol: '_',
      initialState: ''
    });
    setSelectedState(null);
    setSelectedTransition(null);
    setIsEditing(false);
    setValidationErrors([]);
  }, []);

  /**
   * Load a machine from JSON
   */
  const loadMachine = useCallback((machineData: TuringMachine) => {
    setMachine(machineData);
    setSelectedState(null);
    setSelectedTransition(null);
    setIsEditing(false);
    setValidationErrors([]);
  }, []);

  /**
   * Export machine as JSON
   */
  const exportMachine = useCallback(() => {
    return JSON.stringify(machine, null, 2);
  }, [machine]);

  /**
   * Get state by ID
   */
  const getState = useCallback((stateId: string) => {
    return machine.states.find(state => state.id === stateId);
  }, [machine.states]);

  /**
   * Get transitions from a state
   */
  const getTransitionsFromState = useCallback((stateId: string) => {
    return machine.transitions.filter(t => t.fromState === stateId);
  }, [machine.transitions]);

  /**
   * Get transitions to a state
   */
  const getTransitionsToState = useCallback((stateId: string) => {
    return machine.transitions.filter(t => t.toState === stateId);
  }, [machine.transitions]);

  /**
   * Get transitions for a state-symbol pair
   */
  const getTransitionForStateSymbol = useCallback((stateId: string, symbol: string) => {
    return machine.transitions.find(t => t.fromState === stateId && t.readSymbol === symbol);
  }, [machine.transitions]);

  /**
   * Check if machine is valid
   */
  const isValid = useCallback(() => {
    return validationErrors.length === 0 && 
           machine.states.length > 0 && 
           machine.initialState !== '';
  }, [validationErrors, machine]);

  return {
    // State
    machine,
    selectedState,
    selectedTransition,
    isEditing,
    validationErrors,
    
    // State management
    addState,
    updateState,
    removeState,
    getState,
    
    // Transition management
    addTransition,
    updateTransition,
    removeTransition,
    getTransitionsFromState,
    getTransitionsToState,
    getTransitionForStateSymbol,
    
    // Machine configuration
    setInitialState,
    updateAlphabet,
    updateBlankSymbol,
    
    // Validation
    validateMachine,
    clearValidationErrors,
    
    // Machine operations
    resetMachine,
    loadMachine,
    exportMachine,
    
    // Selection
    setSelectedState,
    setSelectedTransition,
    setIsEditing,
    
    // Computed
    isValid: isValid(),
    hasStates: machine.states.length > 0,
    hasTransitions: machine.transitions.length > 0,
    hasInitialState: machine.initialState !== '',
    acceptingStates: machine.states.filter(s => s.isAccepting),
    rejectingStates: machine.states.filter(s => s.isRejecting),
    nonHaltingStates: machine.states.filter(s => !s.isAccepting && !s.isRejecting)
  };
}
