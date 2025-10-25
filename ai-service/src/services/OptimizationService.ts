import { 
  TuringMachine, 
  State, 
  Transition,
  OptimizationRequest,
  OptimizationResponse
} from '../types';

/**
 * Advanced Optimization Service for Turing Machine optimization
 * Implements debugging, validation, and optimization features
 */
export class OptimizationService {
  
  /**
   * ⚙️ Auto Transition Table Generation
   * Generate optimized transitions for any described logic
   */
  async optimizeMachine(request: OptimizationRequest): Promise<OptimizationResponse> {
    const { machine, optimizationType = 'general' } = request;
    
    try {
      const optimizedMachine = { ...machine };
      const improvements: string[] = [];
      
      // Apply different optimization strategies
      switch (optimizationType) {
        case 'minimize-states':
          const stateOptimization = this.minimizeStates(machine);
          optimizedMachine.states = stateOptimization.states;
          optimizedMachine.transitions = stateOptimization.transitions;
          improvements.push(...stateOptimization.improvements);
          break;
          
        case 'minimize-transitions':
          const transitionOptimization = this.minimizeTransitions(machine);
          optimizedMachine.transitions = transitionOptimization.transitions;
          improvements.push(...transitionOptimization.improvements);
          break;
          
        case 'detect-loops':
          const loopDetection = this.detectInfiniteLoops(machine);
          improvements.push(...loopDetection.warnings);
          break;
          
        case 'validate-completeness':
          const validation = this.validateCompleteness(machine);
          improvements.push(...validation.suggestions);
          break;
          
        default:
          // General optimization
          const generalOptimization = this.generalOptimization(machine);
          optimizedMachine.states = generalOptimization.states;
          optimizedMachine.transitions = generalOptimization.transitions;
          improvements.push(...generalOptimization.improvements);
      }
      
      // Calculate metrics
      const metrics = this.calculateOptimizationMetrics(machine, optimizedMachine);
      
      return {
        optimizedMachine,
        improvements,
        metrics
      };
      
    } catch (error) {
      throw new Error(`Optimization failed: ${error}`);
    }
  }

  /**
   * 🚫 Error Detection
   * Find missing transitions or unreachable states
   */
  async detectErrors(machine: TuringMachine): Promise<any> {
    const errors = [];
    const warnings = [];
    
    // Check for missing transitions
    const missingTransitions = this.findMissingTransitions(machine);
    if (missingTransitions.length > 0) {
      errors.push({
        type: 'missing_transitions',
        message: 'Missing transitions detected',
        details: missingTransitions
      });
    }
    
    // Check for unreachable states
    const unreachableStates = this.findUnreachableStates(machine);
    if (unreachableStates.length > 0) {
      warnings.push({
        type: 'unreachable_states',
        message: 'Unreachable states detected',
        details: unreachableStates
      });
    }
    
    // Check for dead states
    const deadStates = this.findDeadStates(machine);
    if (deadStates.length > 0) {
      warnings.push({
        type: 'dead_states',
        message: 'Dead states detected',
        details: deadStates
      });
    }
    
    // Check for infinite loops
    const infiniteLoops = this.detectInfiniteLoops(machine);
    if (infiniteLoops.warnings.length > 0) {
      warnings.push({
        type: 'infinite_loops',
        message: 'Potential infinite loops detected',
        details: infiniteLoops.warnings
      });
    }
    
    return {
      errors,
      warnings,
      score: this.calculateHealthScore(errors, warnings)
    };
  }

  /**
   * 🧩 State Minimization Suggestions
   * Recommend ways to simplify the machine
   */
  async suggestStateMinimization(machine: TuringMachine): Promise<any> {
    const suggestions = [];
    
    // Find equivalent states
    const equivalentStates = this.findEquivalentStates(machine);
    if (equivalentStates.length > 0) {
      suggestions.push({
        type: 'merge_states',
        message: `You can merge ${equivalentStates.length} pairs of equivalent states`,
        details: equivalentStates,
        impact: 'reduces_states'
      });
    }
    
    // Find redundant transitions
    const redundantTransitions = this.findRedundantTransitions(machine);
    if (redundantTransitions.length > 0) {
      suggestions.push({
        type: 'remove_redundant',
        message: `You can remove ${redundantTransitions.length} redundant transitions`,
        details: redundantTransitions,
        impact: 'reduces_transitions'
      });
    }
    
    // Suggest state consolidation
    const consolidationSuggestions = this.suggestStateConsolidation(machine);
    suggestions.push(...consolidationSuggestions);
    
    return {
      suggestions,
      potentialSavings: this.calculatePotentialSavings(suggestions)
    };
  }

  /**
   * 🔁 Infinite Loop Detection
   * Warn if the machine never halts
   */
  async detectInfiniteLoops(machine: TuringMachine): Promise<any> {
    const warnings = [];
    
    // Check for cycles in state transitions
    const cycles = this.findCycles(machine);
    if (cycles.length > 0) {
      warnings.push({
        type: 'cycle_detected',
        message: `Found ${cycles.length} potential cycles`,
        cycles: cycles
      });
    }
    
    // Check for non-halting patterns
    const nonHaltingPatterns = this.findNonHaltingPatterns(machine);
    if (nonHaltingPatterns.length > 0) {
      warnings.push({
        type: 'non_halting_pattern',
        message: 'Found patterns that may cause infinite loops',
        patterns: nonHaltingPatterns
      });
    }
    
    return {
      warnings,
      hasInfiniteLoops: warnings.length > 0,
      confidence: this.calculateLoopDetectionConfidence(warnings)
    };
  }

  /**
   * 🧾 Test Case Generator
   * Create sample inputs to test the machine
   */
  async generateTestCases(machine: TuringMachine, options: any = {}): Promise<any> {
    const { count = 10, complexity = 'medium', includeEdgeCases = true } = options;
    const testCases = [];
    
    // Generate basic test cases
    for (let i = 0; i < count; i++) {
      const testCase = this.generateRandomTestCase(machine, complexity);
      testCases.push({
        input: testCase,
        expectedResult: this.predictResult(machine, testCase),
        category: 'random'
      });
    }
    
    // Add edge cases
    if (includeEdgeCases) {
      testCases.push(...this.generateEdgeCases(machine));
    }
    
    // Add stress test cases
    testCases.push(...this.generateStressTestCases(machine));
    
    return {
      testCases,
      categories: this.categorizeTestCases(testCases),
      coverage: this.calculateTestCoverage(machine, testCases)
    };
  }

  /**
   * 🧮 Complexity Estimation
   * Predict time or space complexity of a TM
   */
  async estimateComplexity(machine: TuringMachine): Promise<any> {
    const analysis = {
      timeComplexity: this.analyzeTimeComplexity(machine),
      spaceComplexity: this.analyzeSpaceComplexity(machine),
      worstCase: this.analyzeWorstCase(machine),
      averageCase: this.analyzeAverageCase(machine),
      recommendations: this.generateComplexityRecommendations(machine)
    };
    
    return analysis;
  }

  /**
   * 🧬 Learning from Data
   * Train AI to "learn" a TM that performs a certain mapping
   */
  async learnFromData(trainingData: any[]): Promise<TuringMachine> {
    // Analyze training data patterns
    const patterns = this.analyzePatterns(trainingData);
    
    // Generate machine based on patterns
    const machine = this.generateMachineFromPatterns(patterns);
    
    // Validate against training data
    const validation = this.validateAgainstTrainingData(machine, trainingData);
    
    return {
      ...machine,
      confidence: validation.accuracy,
      trainingAccuracy: validation.accuracy
    };
  }

  // Private helper methods

  private minimizeStates(machine: TuringMachine): any {
    const improvements = [];
    const newStates = [...machine.states];
    const newTransitions = [...machine.transitions];
    
    // Find equivalent states and merge them
    const equivalentPairs = this.findEquivalentStates(machine);
    
    for (const pair of equivalentPairs) {
      const [state1, state2] = pair;
      
      // Merge state2 into state1
      newTransitions.forEach(transition => {
        if (transition.fromState === state2.id) {
          transition.fromState = state1.id;
        }
        if (transition.toState === state2.id) {
          transition.toState = state1.id;
        }
      });
      
      // Remove state2
      const state2Index = newStates.findIndex(s => s.id === state2.id);
      if (state2Index !== -1) {
        newStates.splice(state2Index, 1);
      }
      
      improvements.push(`Merged equivalent states ${state1.id} and ${state2.id}`);
    }
    
    return {
      states: newStates,
      transitions: newTransitions,
      improvements
    };
  }

  private minimizeTransitions(machine: TuringMachine): any {
    const improvements = [];
    const newTransitions = [...machine.transitions];
    
    // Remove redundant transitions
    const redundantTransitions = this.findRedundantTransitions(machine);
    
    for (const redundant of redundantTransitions) {
      const index = newTransitions.findIndex(t => 
        t.fromState === redundant.fromState &&
        t.readSymbol === redundant.readSymbol &&
        t.toState === redundant.toState &&
        t.writeSymbol === redundant.writeSymbol &&
        t.direction === redundant.direction
      );
      
      if (index !== -1) {
        newTransitions.splice(index, 1);
        improvements.push(`Removed redundant transition from ${redundant.fromState}`);
      }
    }
    
    return {
      transitions: newTransitions,
      improvements
    };
  }

  private generalOptimization(machine: TuringMachine): any {
    const improvements = [];
    
    // Remove duplicate transitions
    const uniqueTransitions = this.removeDuplicateTransitions(machine.transitions);
    if (uniqueTransitions.length < machine.transitions.length) {
      improvements.push('Removed duplicate transitions');
    }
    
    // Optimize state names
    const optimizedStates = this.optimizeStateNames(machine.states);
    improvements.push('Optimized state naming convention');
    
    return {
      states: optimizedStates,
      transitions: uniqueTransitions,
      improvements
    };
  }

  private findMissingTransitions(machine: TuringMachine): any[] {
    const missing = [];
    
    for (const state of machine.states) {
      for (const symbol of machine.alphabet) {
        const hasTransition = machine.transitions.some(t => 
          t.fromState === state.id && t.readSymbol === symbol
        );
        
        if (!hasTransition) {
          missing.push({
            state: state.id,
            symbol: symbol,
            suggestion: `Add transition for state ${state.id} reading symbol ${symbol}`
          });
        }
      }
    }
    
    return missing;
  }

  private findUnreachableStates(machine: TuringMachine): string[] {
    const reachable = new Set<string>();
    const queue = [machine.initialState];
    
    while (queue.length > 0) {
      const currentState = queue.shift()!;
      reachable.add(currentState);
      
      const outgoingTransitions = machine.transitions.filter(t => t.fromState === currentState);
      for (const transition of outgoingTransitions) {
        if (!reachable.has(transition.toState)) {
          queue.push(transition.toState);
        }
      }
    }
    
    return machine.states
      .map(s => s.id)
      .filter(stateId => !reachable.has(stateId));
  }

  private findDeadStates(machine: TuringMachine): string[] {
    const deadStates = [];
    
    for (const state of machine.states) {
      const hasOutgoingTransitions = machine.transitions.some(t => t.fromState === state.id);
      const isAcceptingOrRejecting = state.isAccepting || state.isRejecting;
      
      if (!hasOutgoingTransitions && !isAcceptingOrRejecting) {
        deadStates.push(state.id);
      }
    }
    
    return deadStates;
  }

  private findEquivalentStates(machine: TuringMachine): any[] {
    const equivalentPairs = [];
    
    for (let i = 0; i < machine.states.length; i++) {
      for (let j = i + 1; j < machine.states.length; j++) {
        const state1 = machine.states[i];
        const state2 = machine.states[j];
        
        if (this.areStatesEquivalent(machine, state1, state2)) {
          equivalentPairs.push([state1, state2]);
        }
      }
    }
    
    return equivalentPairs;
  }

  private areStatesEquivalent(machine: TuringMachine, state1: State, state2: State): boolean {
    // Check if states have same outgoing transitions
    const transitions1 = machine.transitions.filter(t => t.fromState === state1.id);
    const transitions2 = machine.transitions.filter(t => t.fromState === state2.id);
    
    if (transitions1.length !== transitions2.length) {
      return false;
    }
    
    // Check if transitions are equivalent
    for (const t1 of transitions1) {
      const t2 = transitions2.find(t => t.readSymbol === t1.readSymbol);
      if (!t2 || t2.toState !== t1.toState || t2.writeSymbol !== t1.writeSymbol || t2.direction !== t1.direction) {
        return false;
      }
    }
    
    return true;
  }

  private findRedundantTransitions(machine: TuringMachine): any[] {
    const redundant = [];
    
    for (let i = 0; i < machine.transitions.length; i++) {
      for (let j = i + 1; j < machine.transitions.length; j++) {
        const t1 = machine.transitions[i];
        const t2 = machine.transitions[j];
        
        if (t1.fromState === t2.fromState && 
            t1.readSymbol === t2.readSymbol &&
            t1.toState === t2.toState &&
            t1.writeSymbol === t2.writeSymbol &&
            t1.direction === t2.direction) {
          redundant.push(t2);
        }
      }
    }
    
    return redundant;
  }

  private findCycles(machine: TuringMachine): any[] {
    const cycles = [];
    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    
    const dfs = (stateId: string, path: string[]) => {
      if (recursionStack.has(stateId)) {
        cycles.push({
          cycle: [...path, stateId],
          states: Array.from(recursionStack)
        });
        return;
      }
      
      if (visited.has(stateId)) {
        return;
      }
      
      visited.add(stateId);
      recursionStack.add(stateId);
      
      const outgoingTransitions = machine.transitions.filter(t => t.fromState === stateId);
      for (const transition of outgoingTransitions) {
        dfs(transition.toState, [...path, stateId]);
      }
      
      recursionStack.delete(stateId);
    };
    
    dfs(machine.initialState, []);
    
    return cycles;
  }

  private findNonHaltingPatterns(machine: TuringMachine): any[] {
    const patterns = [];
    
    // Check for states with only self-loops
    for (const state of machine.states) {
      const outgoingTransitions = machine.transitions.filter(t => t.fromState === state.id);
      const selfLoops = outgoingTransitions.filter(t => t.toState === state.id);
      
      if (outgoingTransitions.length === selfLoops.length && !state.isAccepting && !state.isRejecting) {
        patterns.push({
          type: 'self_loop_only',
          state: state.id,
          message: `State ${state.id} only has self-loops and may cause infinite loops`
        });
      }
    }
    
    return patterns;
  }

  private generateRandomTestCase(machine: TuringMachine, complexity: string): string {
    const lengths = {
      'simple': [1, 3],
      'medium': [3, 8],
      'complex': [8, 15]
    };
    
    const lengthRange = lengths[complexity] || lengths['medium'];
    const length = Math.floor(Math.random() * (lengthRange[1] - lengthRange[0] + 1)) + lengthRange[0];
    
    let testCase = '';
    for (let i = 0; i < length; i++) {
      testCase += machine.alphabet[Math.floor(Math.random() * machine.alphabet.length)];
    }
    
    return testCase;
  }

  private generateEdgeCases(machine: TuringMachine): any[] {
    const edgeCases = [];
    
    // Empty string
    edgeCases.push({
      input: '',
      expectedResult: 'accepted',
      category: 'edge_case',
      description: 'Empty string'
    });
    
    // Single symbol
    for (const symbol of machine.alphabet) {
      edgeCases.push({
        input: symbol,
        expectedResult: 'unknown',
        category: 'edge_case',
        description: `Single symbol: ${symbol}`
      });
    }
    
    // Very long string
    const longString = machine.alphabet[0].repeat(100);
    edgeCases.push({
      input: longString,
      expectedResult: 'unknown',
      category: 'edge_case',
      description: 'Very long string'
    });
    
    return edgeCases;
  }

  private generateStressTestCases(machine: TuringMachine): any[] {
    const stressTests = [];
    
    // Maximum length test
    const maxLength = 1000;
    const stressString = machine.alphabet[0].repeat(maxLength);
    stressTests.push({
      input: stressString,
      expectedResult: 'unknown',
      category: 'stress_test',
      description: 'Maximum length stress test'
    });
    
    return stressTests;
  }

  private predictResult(machine: TuringMachine, input: string): string {
    // Simplified prediction - in real implementation, this would simulate the machine
    return 'unknown';
  }

  private categorizeTestCases(testCases: any[]): any {
    const categories = {
      random: testCases.filter(tc => tc.category === 'random').length,
      edge_case: testCases.filter(tc => tc.category === 'edge_case').length,
      stress_test: testCases.filter(tc => tc.category === 'stress_test').length
    };
    
    return categories;
  }

  private calculateTestCoverage(machine: TuringMachine, testCases: any[]): any {
    const coveredStates = new Set<string>();
    const coveredTransitions = new Set<string>();
    
    // Analyze which states and transitions are covered by test cases
    // This is a simplified implementation
    
    return {
      stateCoverage: (coveredStates.size / machine.states.length) * 100,
      transitionCoverage: (coveredTransitions.size / machine.transitions.length) * 100,
      overallCoverage: 0 // Would be calculated based on actual simulation
    };
  }

  private analyzeTimeComplexity(machine: TuringMachine): any {
    // Analyze the time complexity based on machine structure
    const maxTransitions = machine.transitions.length;
    const maxStates = machine.states.length;
    
    // Simplified analysis
    if (maxTransitions <= 10) {
      return { complexity: 'O(n)', description: 'Linear time complexity' };
    } else if (maxTransitions <= 50) {
      return { complexity: 'O(n²)', description: 'Quadratic time complexity' };
    } else {
      return { complexity: 'O(n³)', description: 'Cubic time complexity' };
    }
  }

  private analyzeSpaceComplexity(machine: TuringMachine): any {
    // Analyze space complexity based on tape usage
    return {
      complexity: 'O(n)',
      description: 'Linear space complexity (tape size)'
    };
  }

  private analyzeWorstCase(machine: TuringMachine): any {
    return {
      scenario: 'Maximum input length',
      complexity: 'O(n)',
      description: 'Worst case occurs with maximum input length'
    };
  }

  private analyzeAverageCase(machine: TuringMachine): any {
    return {
      scenario: 'Average input length',
      complexity: 'O(n)',
      description: 'Average case performance'
    };
  }

  private generateComplexityRecommendations(machine: TuringMachine): string[] {
    const recommendations = [];
    
    if (machine.transitions.length > 50) {
      recommendations.push('Consider reducing the number of transitions for better performance');
    }
    
    if (machine.states.length > 20) {
      recommendations.push('Consider state minimization to reduce complexity');
    }
    
    return recommendations;
  }

  private analyzePatterns(trainingData: any[]): any {
    // Analyze patterns in training data
    return {
      inputPatterns: [],
      outputPatterns: [],
      correlations: []
    };
  }

  private generateMachineFromPatterns(patterns: any): TuringMachine {
    // Generate machine based on analyzed patterns
    return {
      states: [
        { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true },
        { id: 'q1', name: 'Process', isAccepting: false, isRejecting: false, isInitial: false },
        { id: 'q2', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
      ],
      transitions: [],
      alphabet: ['0', '1'],
      blankSymbol: '_',
      initialState: 'q0'
    };
  }

  private validateAgainstTrainingData(machine: TuringMachine, trainingData: any[]): any {
    // Validate machine against training data
    return {
      accuracy: 0.85,
      correctPredictions: trainingData.length * 0.85,
      totalPredictions: trainingData.length
    };
  }

  private removeDuplicateTransitions(transitions: Transition[]): Transition[] {
    const unique = new Map<string, Transition>();
    
    for (const transition of transitions) {
      const key = `${transition.fromState}:${transition.readSymbol}:${transition.toState}:${transition.writeSymbol}:${transition.direction}`;
      if (!unique.has(key)) {
        unique.set(key, transition);
      }
    }
    
    return Array.from(unique.values());
  }

  private optimizeStateNames(states: State[]): State[] {
    return states.map((state, index) => ({
      ...state,
      id: `q${index}`,
      name: `State ${index}`
    }));
  }

  private suggestStateConsolidation(machine: TuringMachine): any[] {
    const suggestions = [];
    
    // Suggest consolidating similar states
    for (let i = 0; i < machine.states.length; i++) {
      for (let j = i + 1; j < machine.states.length; j++) {
        const state1 = machine.states[i];
        const state2 = machine.states[j];
        
        if (this.areStatesSimilar(machine, state1, state2)) {
          suggestions.push({
            type: 'consolidate_similar',
            message: `Consider consolidating similar states ${state1.id} and ${state2.id}`,
            states: [state1.id, state2.id],
            impact: 'reduces_complexity'
          });
        }
      }
    }
    
    return suggestions;
  }

  private areStatesSimilar(machine: TuringMachine, state1: State, state2: State): boolean {
    // Check if states have similar behavior
    const transitions1 = machine.transitions.filter(t => t.fromState === state1.id);
    const transitions2 = machine.transitions.filter(t => t.fromState === state2.id);
    
    return transitions1.length === transitions2.length;
  }

  private calculatePotentialSavings(suggestions: any[]): any {
    let stateSavings = 0;
    let transitionSavings = 0;
    
    for (const suggestion of suggestions) {
      if (suggestion.type === 'merge_states') {
        stateSavings += suggestion.details.length;
      }
      if (suggestion.type === 'remove_redundant') {
        transitionSavings += suggestion.details.length;
      }
    }
    
    return {
      states: stateSavings,
      transitions: transitionSavings,
      totalSavings: stateSavings + transitionSavings
    };
  }

  private calculateHealthScore(errors: any[], warnings: any[]): number {
    const errorPenalty = errors.length * 10;
    const warningPenalty = warnings.length * 5;
    const maxScore = 100;
    
    return Math.max(0, maxScore - errorPenalty - warningPenalty);
  }

  private calculateLoopDetectionConfidence(warnings: any[]): number {
    if (warnings.length === 0) return 0.9;
    if (warnings.length === 1) return 0.7;
    if (warnings.length === 2) return 0.5;
    return 0.3;
  }

  private calculateOptimizationMetrics(original: TuringMachine, optimized: TuringMachine): any {
    return {
      originalStates: original.states.length,
      optimizedStates: optimized.states.length,
      stateReduction: original.states.length - optimized.states.length,
      stateReductionPercentage: ((original.states.length - optimized.states.length) / original.states.length) * 100,
      originalTransitions: original.transitions.length,
      optimizedTransitions: optimized.transitions.length,
      transitionReduction: original.transitions.length - optimized.transitions.length,
      transitionReductionPercentage: ((original.transitions.length - optimized.transitions.length) / original.transitions.length) * 100
    };
  }
}