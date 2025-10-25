/**
 * Problem Solving Service - Converts natural language problems into Turing Machine solutions
 */

import {
  ProblemSolvingRequest,
  ProblemSolvingResponse,
  ProblemAnalysis,
  TuringMachine,
  State,
  Transition
} from '../types';

export class ProblemSolvingService {
  
  async solveProblem(request: ProblemSolvingRequest): Promise<ProblemSolvingResponse> {
    const { problem, inputType = 'string', outputType = 'string', examples = [] } = request;
    
    // Validate required fields
    if (!problem || typeof problem !== 'string') {
      throw new Error('Problem description is required and must be a string');
    }
    
    try {
      // Analyze the problem
      const analysis = this.analyzeProblem(problem, inputType, outputType);
      
      // Generate the Turing Machine
      const machine = this.generateMachine(analysis, examples, problem.toLowerCase());
      
      // Create test cases
      const testCases = this.generateTestCases(analysis, examples);
      
      // Generate step-by-step solution
      const stepByStepSolution = this.generateStepByStepSolution(machine, analysis, testCases.length > 0 ? testCases[0] : { input: 'example', expectedOutput: 'result', description: 'Sample test case' });
      
      // Calculate confidence
      const confidence = this.calculateConfidence(analysis, examples.length);
      
      // Generate explanation
      const explanation = this.generateExplanation(analysis, machine);
      
      return {
        analysis,
        machine,
        testCases,
        stepByStepSolution,
        confidence,
        explanation
      };
      
    } catch (error: any) {
      console.error("Error in problem solving:", error);
      throw new Error(`Failed to solve problem: ${error.message}`);
    }
  }
  
  private analyzeProblem(problem: string, inputType: string, outputType: string): ProblemAnalysis {
    const problemLower = problem.toLowerCase();
    
    // Problem type classification
    let problemType = 'general';
    let complexity: 'simple' | 'moderate' | 'complex' = 'moderate';
    let approach = '';
    let keyInsights: string[] = [];
    let challenges: string[] = [];
    let estimatedStates = 5;
    let estimatedTransitions = 10;
    
    // Pattern matching for common problems
    if (problemLower.includes('palindrome') || problemLower.includes('reverse')) {
      problemType = 'string_manipulation';
      complexity = 'moderate';
      approach = 'Two-pointer approach with state tracking';
      keyInsights = [
        'Compare characters from both ends',
        'Track position and comparison state',
        'Handle odd/even length strings'
      ];
      challenges = [
        'Managing head position for comparison',
        'Detecting string boundaries',
        'Handling empty strings'
      ];
      estimatedStates = 6;
      estimatedTransitions = 15;
    }
    
    else if (problemLower.includes('binary') && (problemLower.includes('add') || problemLower.includes('increment'))) {
      problemType = 'arithmetic';
      complexity = 'moderate';
      approach = 'Binary addition with carry propagation';
      keyInsights = [
        'Process digits from right to left',
        'Handle carry propagation',
        'Manage binary arithmetic rules'
      ];
      challenges = [
        'Carry propagation across multiple digits',
        'Handling different input lengths',
        'Overflow detection'
      ];
      estimatedStates = 8;
      estimatedTransitions = 20;
    }
    
    else if ((problemLower.includes('binary') && (problemLower.includes('multiply') || problemLower.includes('multiplies'))) || problemLower.includes('multiplication')) {
      problemType = 'arithmetic';
      complexity = 'complex';
      approach = 'Binary multiplication using repeated addition';
      keyInsights = [
        'Use repeated addition for multiplication',
        'Handle binary arithmetic rules',
        'Manage intermediate results',
        'Process multiplicand and multiplier'
      ];
      challenges = [
        'Implementing multiplication as repeated addition',
        'Handling binary arithmetic',
        'Managing intermediate storage',
        'Handling different input lengths'
      ];
      estimatedStates = 12;
      estimatedTransitions = 35;
    }
    
    else if (problemLower.includes('count') || problemLower.includes('number of')) {
      problemType = 'counting';
      complexity = 'simple';
      approach = 'Linear scan with counter';
      keyInsights = [
        'Scan input sequentially',
        'Increment counter for matches',
        'Output final count'
      ];
      challenges = [
        'Converting count to output format',
        'Handling edge cases (empty input)'
      ];
      estimatedStates = 4;
      estimatedTransitions = 8;
    }
    
    else if (problemLower.includes('sort') || problemLower.includes('order')) {
      problemType = 'sorting';
      complexity = 'complex';
      approach = 'Bubble sort or insertion sort simulation';
      keyInsights = [
        'Multiple passes through data',
        'Compare and swap elements',
        'Track sorting progress'
      ];
      challenges = [
        'Managing multiple passes',
        'Detecting when sorting is complete',
        'Efficient element swapping'
      ];
      estimatedStates = 10;
      estimatedTransitions = 30;
    }
    
    else if (problemLower.includes('duplicate') || problemLower.includes('remove')) {
      problemType = 'string_processing';
      complexity = 'moderate';
      approach = 'Mark and remove duplicates';
      keyInsights = [
        'Track seen elements',
        'Mark duplicates for removal',
        'Compact output'
      ];
      challenges = [
        'Efficient duplicate detection',
        'Maintaining original order',
        'Handling multiple duplicates'
      ];
      estimatedStates = 7;
      estimatedTransitions = 18;
    }
    
    else {
      // Generic analysis
      problemType = 'general';
      complexity = 'moderate';
      approach = 'State-based processing with pattern matching';
      keyInsights = [
        'Break problem into phases',
        'Use states to track progress',
        'Handle edge cases systematically'
      ];
      challenges = [
        'Designing appropriate state transitions',
        'Handling all possible inputs',
        'Ensuring termination'
      ];
      estimatedStates = 6;
      estimatedTransitions = 12;
    }
    
    return {
      problemType,
      complexity,
      approach,
      keyInsights,
      challenges,
      estimatedStates,
      estimatedTransitions
    };
  }
  
  private generateMachine(analysis: ProblemAnalysis, examples: Array<{input: string, output: string}>, problemLower: string): TuringMachine {
    const { problemType, complexity } = analysis;
    
    // Generate alphabet based on examples or problem type
    const alphabet = this.generateAlphabet(examples, problemType);
    
    // Generate states based on problem type
    const states = this.generateStates(problemType, complexity, problemLower);
    
    // Generate transitions based on problem type
    const transitions = this.generateTransitions(problemType, states, alphabet);
    
    return {
      states,
      transitions,
      alphabet,
      blankSymbol: '_',
      initialState: 'q0'
    };
  }
  
  private generateAlphabet(examples: Array<{input: string, output: string}>, problemType: string): string[] {
    const symbols = new Set<string>();
    
    // Extract symbols from examples
    examples.forEach(example => {
      example.input.split('').forEach(char => symbols.add(char));
      example.output.split('').forEach(char => symbols.add(char));
    });
    
    // Add default symbols based on problem type
    if (problemType === 'arithmetic') {
      symbols.add('0');
      symbols.add('1');
    } else if (problemType === 'string_manipulation') {
      symbols.add('a');
      symbols.add('b');
    } else {
      symbols.add('0');
      symbols.add('1');
      symbols.add('a');
      symbols.add('b');
    }
    
    return Array.from(symbols);
  }
  
  private generateStates(problemType: string, complexity: string, problemLower: string): State[] {
    const states: State[] = [
      { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true }
    ];
    
    switch (problemType) {
      case 'palindrome':
        states.push(
          { id: 'q1', name: 'Read Left', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q2', name: 'Read Right', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q3', name: 'Compare', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q4', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false },
          { id: 'q5', name: 'Reject', isAccepting: false, isRejecting: true, isInitial: false }
        );
        break;
        
      case 'arithmetic':
        if (problemLower.includes('multiply') || problemLower.includes('multiplies')) {
          // Binary multiplication states
          states.push(
            { id: 'q1', name: 'Parse Input', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q2', name: 'Initialize Result', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q3', name: 'Check Multiplier', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q4', name: 'Add Multiplicand', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q5', name: 'Shift Multiplicand', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q6', name: 'Shift Multiplier', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q7', name: 'Check Complete', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q8', name: 'Output Result', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q9', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
          );
        } else {
          // Binary addition states
          states.push(
            { id: 'q1', name: 'Process', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q2', name: 'Carry', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q3', name: 'Output', isAccepting: false, isRejecting: false, isInitial: false },
            { id: 'q4', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
          );
        }
        break;
        
      case 'counting':
        states.push(
          { id: 'q1', name: 'Count', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q2', name: 'Convert', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q3', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
        );
        break;
        
      default:
        states.push(
          { id: 'q1', name: 'Process', isAccepting: false, isRejecting: false, isInitial: false },
          { id: 'q2', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
        );
    }
    
    return states;
  }
  
  private generateTransitions(problemType: string, states: State[], alphabet: string[]): Transition[] {
    const transitions: Transition[] = [];
    
    switch (problemType) {
      case 'palindrome':
        // Simplified palindrome checker transitions
        alphabet.forEach(symbol => {
          if (symbol !== '_') {
            transitions.push(
              { fromState: 'q0', readSymbol: symbol, toState: 'q1', writeSymbol: symbol, direction: 'R' },
              { fromState: 'q1', readSymbol: symbol, toState: 'q1', writeSymbol: symbol, direction: 'R' },
              { fromState: 'q1', readSymbol: '_', toState: 'q2', writeSymbol: '_', direction: 'L' }
            );
          }
        });
        transitions.push(
          { fromState: 'q2', readSymbol: '_', toState: 'q4', writeSymbol: '_', direction: 'S' }
        );
        break;
        
      case 'arithmetic':
        // Binary increment transitions
        transitions.push(
          { fromState: 'q0', readSymbol: '0', toState: 'q1', writeSymbol: '0', direction: 'R' },
          { fromState: 'q0', readSymbol: '1', toState: 'q1', writeSymbol: '1', direction: 'R' },
          { fromState: 'q1', readSymbol: '0', toState: 'q1', writeSymbol: '0', direction: 'R' },
          { fromState: 'q1', readSymbol: '1', toState: 'q1', writeSymbol: '1', direction: 'R' },
          { fromState: 'q1', readSymbol: '_', toState: 'q2', writeSymbol: '_', direction: 'L' },
          { fromState: 'q2', readSymbol: '0', toState: 'q3', writeSymbol: '1', direction: 'L' },
          { fromState: 'q2', readSymbol: '1', toState: 'q2', writeSymbol: '0', direction: 'L' },
          { fromState: 'q3', readSymbol: '0', toState: 'q3', writeSymbol: '0', direction: 'L' },
          { fromState: 'q3', readSymbol: '1', toState: 'q3', writeSymbol: '1', direction: 'L' },
          { fromState: 'q3', readSymbol: '_', toState: 'q4', writeSymbol: '_', direction: 'R' }
        );
        break;
        
      case 'counting':
        // Count '1's in binary string
        transitions.push(
          { fromState: 'q0', readSymbol: '0', toState: 'q0', writeSymbol: '0', direction: 'R' },
          { fromState: 'q0', readSymbol: '1', toState: 'q1', writeSymbol: '1', direction: 'R' },
          { fromState: 'q1', readSymbol: '0', toState: 'q0', writeSymbol: '0', direction: 'R' },
          { fromState: 'q1', readSymbol: '1', toState: 'q1', writeSymbol: '1', direction: 'R' },
          { fromState: 'q0', readSymbol: '_', toState: 'q2', writeSymbol: '_', direction: 'L' },
          { fromState: 'q1', readSymbol: '_', toState: 'q2', writeSymbol: '_', direction: 'L' },
          { fromState: 'q2', readSymbol: '0', toState: 'q2', writeSymbol: '0', direction: 'L' },
          { fromState: 'q2', readSymbol: '1', toState: 'q2', writeSymbol: '1', direction: 'L' },
          { fromState: 'q2', readSymbol: '_', toState: 'q3', writeSymbol: '_', direction: 'R' }
        );
        break;
        
      default:
        // Generic transitions
        alphabet.forEach(symbol => {
          if (symbol !== '_') {
            transitions.push(
              { fromState: 'q0', readSymbol: symbol, toState: 'q1', writeSymbol: symbol, direction: 'R' },
              { fromState: 'q1', readSymbol: symbol, toState: 'q1', writeSymbol: symbol, direction: 'R' },
              { fromState: 'q1', readSymbol: '_', toState: 'q2', writeSymbol: '_', direction: 'S' }
            );
          }
        });
    }
    
    return transitions;
  }
  
  private generateTestCases(analysis: ProblemAnalysis, examples: Array<{input: string, output: string}>): Array<{input: string, expectedOutput: string, description: string}> {
    const testCases = [...examples.map(ex => ({
      input: ex.input,
      expectedOutput: ex.output,
      description: `User provided example: ${ex.input} → ${ex.output}`
    }))];
    
    // Add generated test cases based on problem type
    switch (analysis.problemType) {
      case 'palindrome':
        testCases.push(
          { input: 'aba', expectedOutput: 'accept', description: 'Simple palindrome' },
          { input: 'ab', expectedOutput: 'reject', description: 'Non-palindrome' },
          { input: 'a', expectedOutput: 'accept', description: 'Single character' }
        );
        break;
        
      case 'arithmetic':
        testCases.push(
          { input: '101', expectedOutput: '110', description: 'Binary increment: 5 → 6' },
          { input: '111', expectedOutput: '1000', description: 'Binary increment with carry' },
          { input: '0', expectedOutput: '1', description: 'Increment zero' }
        );
        break;
        
      case 'counting':
        testCases.push(
          { input: '101', expectedOutput: '2', description: 'Count 1s in 101' },
          { input: '000', expectedOutput: '0', description: 'Count 1s in 000' },
          { input: '111', expectedOutput: '3', description: 'Count 1s in 111' }
        );
        break;
    }
    
    return testCases;
  }
  
  private generateStepByStepSolution(machine: TuringMachine, analysis: ProblemAnalysis, testCase: {input: string, expectedOutput: string, description: string}): any {
    const { problemType } = analysis;
    
    // Generate execution steps for the first test case
    const executionSteps = this.simulateExecution(machine, testCase.input);
    
    return {
      overview: `This Turing Machine solves the problem by ${analysis.approach.toLowerCase()}. The solution involves ${analysis.keyInsights.length} key phases.`,
      phases: [
        {
          phase: 'Initialization',
          description: 'Set up initial state and position head at start of input',
          states: ['q0'],
          transitions: machine.transitions.filter(t => t.fromState === 'q0')
        },
        {
          phase: 'Processing',
          description: 'Main computation logic based on problem requirements',
          states: machine.states.filter(s => !s.isAccepting && !s.isRejecting && !s.isInitial).map(s => s.id),
          transitions: machine.transitions.filter(t => t.fromState !== 'q0' && !machine.states.find(s => s.id === t.toState)?.isAccepting)
        },
        {
          phase: 'Termination',
          description: 'Reach accepting or rejecting state',
          states: machine.states.filter(s => s.isAccepting || s.isRejecting).map(s => s.id),
          transitions: machine.transitions.filter(t => machine.states.find(s => s.id === t.toState)?.isAccepting || machine.states.find(s => s.id === t.toState)?.isRejecting)
        }
      ],
      executionSteps
    };
  }
  
  private simulateExecution(machine: TuringMachine, input: string): Array<{step: number, description: string, tapeState: string, headPosition: number, currentState: string, action: string}> {
    const steps = [];
    let tape = input.split('');
    let headPosition = 0;
    let currentState = machine.initialState;
    let step = 0;
    
    // Add initial step
    steps.push({
      step: step++,
      description: `Start with input "${input}"`,
      tapeState: tape.join(''),
      headPosition,
      currentState,
      action: 'Initialize'
    });
    
    // Simulate execution (simplified)
    for (let i = 0; i < Math.min(10, input.length + 5); i++) {
      const currentSymbol = tape[headPosition] || '_';
      const transition = machine.transitions.find(t => 
        t.fromState === currentState && t.readSymbol === currentSymbol
      );
      
      if (!transition) break;
      
      // Apply transition
      tape[headPosition] = transition.writeSymbol;
      currentState = transition.toState;
      
      if (transition.direction === 'L') headPosition = Math.max(0, headPosition - 1);
      else if (transition.direction === 'R') headPosition++;
      
      steps.push({
        step: step++,
        description: `Read '${currentSymbol}', write '${transition.writeSymbol}', move ${transition.direction}, go to ${currentState}`,
        tapeState: tape.join(''),
        headPosition,
        currentState,
        action: `δ(${transition.fromState}, ${currentSymbol}) = (${transition.toState}, ${transition.writeSymbol}, ${transition.direction})`
      });
      
      // Check if we've reached a final state
      const state = machine.states.find(s => s.id === currentState);
      if (state?.isAccepting || state?.isRejecting) {
        steps.push({
          step: step++,
          description: `Reached ${state.isAccepting ? 'accepting' : 'rejecting'} state ${currentState}`,
          tapeState: tape.join(''),
          headPosition,
          currentState,
          action: state.isAccepting ? 'ACCEPT' : 'REJECT'
        });
        break;
      }
    }
    
    return steps;
  }
  
  private calculateConfidence(analysis: ProblemAnalysis, exampleCount: number): number {
    let confidence = 0.7; // Base confidence
    
    // Adjust based on complexity
    if (analysis.complexity === 'simple') confidence += 0.2;
    else if (analysis.complexity === 'moderate') confidence += 0.1;
    
    // Adjust based on examples provided
    confidence += Math.min(0.2, exampleCount * 0.05);
    
    return Math.min(0.95, confidence);
  }
  
  private generateExplanation(analysis: ProblemAnalysis, machine: TuringMachine): string {
    return `This Turing Machine implements a ${analysis.complexity} solution for ${analysis.problemType} problems. ` +
           `It uses ${machine.states.length} states and ${machine.transitions.length} transitions to ${analysis.approach.toLowerCase()}. ` +
           `The key insights are: ${analysis.keyInsights.join(', ')}. ` +
           `Main challenges include: ${analysis.challenges.join(', ')}.`;
  }
}
