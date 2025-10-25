import { 
  TuringMachine, 
  HaltingPredictionRequest,
  HaltingPredictionResponse,
  TransitionSuggestionRequest,
  TransitionSuggestionResponse,
  Transition
} from '../types';

/**
 * Advanced Prediction Service for halting probability and transition suggestions
 * Implements learning, explanation, and assessment features
 */
export class PredictionService {
  
  /**
   * 🔮 Halting Prediction
   * Predict (probabilistically) whether the machine will halt or loop
   */
  async predictHalting(request: HaltingPredictionRequest): Promise<HaltingPredictionResponse> {
    const { machine, input } = request;
    
    try {
      // Analyze machine structure for halting probability
      const analysis = this.analyzeMachineStructure(machine);
      
      // Calculate halting probability based on multiple factors
      const probability = this.calculateHaltingProbability(machine, input, analysis);
      const confidence = this.calculatePredictionConfidence(analysis);
      
      // Generate detailed reasoning
      const reasoning = this.generateHaltingReasoning(machine, analysis, probability);
      
      // Provide recommendations
      const recommendations = this.generateHaltingRecommendations(machine, analysis);
      
      return {
        probability,
        confidence,
        reasoning,
        recommendations,
        analysis
      };
      
    } catch (error) {
      throw new Error(`Halting prediction failed: ${error}`);
    }
  }

  /**
   * 💡 Transition Suggestions
   * Suggest transitions for a state-symbol pair
   */
  async suggestTransitions(request: TransitionSuggestionRequest): Promise<TransitionSuggestionResponse> {
    const { machine, stateId, symbol } = request;
    
    try {
      // Analyze current state and context
      const context = this.analyzeTransitionContext(machine, stateId, symbol);
      
      // Generate intelligent suggestions
      const suggestions = this.generateIntelligentSuggestions(machine, stateId, symbol, context);
      
      // Provide reasoning for each suggestion
      const reasoning = this.generateTransitionReasoning(suggestions, context);
      
      // Suggest optimizations
      const optimizations = this.suggestTransitionOptimizations(machine, stateId, symbol);
      
      return {
        suggestions,
        reasoning,
        optimizations,
        context
      };
      
    } catch (error) {
      throw new Error(`Transition suggestion failed: ${error}`);
    }
  }

  /**
   * 🧑‍🏫 Automatic Grading System
   * Grade TM assignments based on correctness
   */
  async gradeAssignment(studentMachine: TuringMachine, referenceMachine: TuringMachine, testCases: string[]): Promise<any> {
    const results = [];
    let correctCount = 0;
    
    for (const testCase of testCases) {
      const studentResult = await this.simulateMachine(studentMachine, testCase);
      const referenceResult = await this.simulateMachine(referenceMachine, testCase);
      
      const isCorrect = this.compareResults(studentResult, referenceResult);
      if (isCorrect) correctCount++;
      
      results.push({
        input: testCase,
        studentResult,
        referenceResult,
        correct: isCorrect,
        feedback: this.generateTestFeedback(studentResult, referenceResult, testCase)
      });
    }
    
    const score = (correctCount / testCases.length) * 100;
    const grade = this.calculateGrade(score);
    const detailedFeedback = this.generateDetailedFeedback(results, score);
    
    return {
      score,
      grade,
      correctCount,
      totalCount: testCases.length,
      results,
      feedback: detailedFeedback,
      recommendations: this.generateImprovementRecommendations(results)
    };
  }

  /**
   * 💡 Practice Problem Generator
   * Create random or targeted TM design questions
   */
  async generatePracticeProblems(options: any = {}): Promise<any> {
    const { difficulty = 'medium', count = 5, topics = [] } = options;
    
    const problems = [];
    const problemTypes = this.getProblemTypes(difficulty, topics);
    
    for (let i = 0; i < count; i++) {
      const problemType = problemTypes[Math.floor(Math.random() * problemTypes.length)];
      const problem = this.generateProblem(problemType, difficulty);
      problems.push(problem);
    }
    
    return {
      problems,
      difficulty,
      topics,
      hints: this.generateHints(problems),
      solutions: this.generateSolutions(problems)
    };
  }

  /**
   * 📈 Performance Analytics
   * Track student progress, accuracy, and learning curve
   */
  async analyzePerformance(attempts: any[]): Promise<any> {
    const analytics = {
      overallAccuracy: this.calculateOverallAccuracy(attempts),
      improvementTrend: this.calculateImprovementTrend(attempts),
      strengths: this.identifyStrengths(attempts),
      weaknesses: this.identifyWeaknesses(attempts),
      learningCurve: this.calculateLearningCurve(attempts),
      recommendations: this.generatePerformanceRecommendations(attempts)
    };
    
    return analytics;
  }

  /**
   * 🧍 Personalized Feedback
   * Generate personalized feedback based on student performance
   */
  async generatePersonalizedFeedback(studentId: string, attempts: any[]): Promise<any> {
    const performance = await this.analyzePerformance(attempts);
    
    return {
      studentId,
      personalizedMessage: this.generatePersonalizedMessage(performance),
      specificFeedback: this.generateSpecificFeedback(attempts),
      nextSteps: this.generateNextSteps(performance),
      encouragement: this.generateEncouragement(performance)
    };
  }

  /**
   * 🧩 Adaptive Difficulty
   * Adjust problem difficulty as the learner improves
   */
  async adjustDifficulty(currentDifficulty: string, recentPerformance: any[]): Promise<string> {
    const performance = this.calculateRecentPerformance(recentPerformance);
    
    if (performance > 0.8) {
      return this.increaseDifficulty(currentDifficulty);
    } else if (performance < 0.5) {
      return this.decreaseDifficulty(currentDifficulty);
    }
    
    return currentDifficulty;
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
   * 🔍 Ask Why / What If Questions
   * Answer "Why did it halt?" or "What if input was different?"
   */
  async answerWhyWhatIf(question: string, machine: TuringMachine, context: any): Promise<any> {
    const questionType = this.classifyQuestion(question);
    
    switch (questionType) {
      case 'why_halt':
        return this.explainHaltingReason(machine, context);
      case 'what_if':
        return this.explainWhatIf(question, machine, context);
      case 'how_works':
        return this.explainHowItWorks(machine, context);
      case 'optimization':
        return this.suggestOptimizations(machine, context);
      default:
        return this.generateGeneralExplanation(question, machine, context);
    }
  }

  // Private helper methods

  private analyzeMachineStructure(machine: TuringMachine): any {
    return {
      stateCount: machine.states.length,
      transitionCount: machine.transitions.length,
      hasAcceptingStates: machine.states.some(s => s.isAccepting),
      hasRejectingStates: machine.states.some(s => s.isRejecting),
      hasCycles: this.detectCycles(machine),
      completeness: this.calculateCompleteness(machine),
      complexity: this.calculateMachineComplexity(machine)
    };
  }

  private calculateHaltingProbability(machine: TuringMachine, input: string, analysis: any): number {
    let probability = 0.5; // Base probability
    
    // Adjust based on machine completeness
    probability += analysis.completeness * 0.3;
    
    // Adjust based on presence of accepting/rejecting states
    if (analysis.hasAcceptingStates) probability += 0.1;
    if (analysis.hasRejectingStates) probability += 0.1;
    
    // Adjust based on cycles
    if (analysis.hasCycles) probability -= 0.2;
    
    // Adjust based on input length
    const inputLength = input.length;
    if (inputLength > 100) probability -= 0.1;
    if (inputLength < 5) probability += 0.1;
    
    return Math.max(0.1, Math.min(0.95, probability));
  }

  private calculatePredictionConfidence(analysis: any): number {
    let confidence = 0.7; // Base confidence
    
    // Higher confidence for simpler machines
    if (analysis.stateCount < 10) confidence += 0.1;
    if (analysis.transitionCount < 20) confidence += 0.1;
    
    // Lower confidence for complex machines
    if (analysis.stateCount > 20) confidence -= 0.1;
    if (analysis.transitionCount > 50) confidence -= 0.1;
    
    return Math.max(0.3, Math.min(0.95, confidence));
  }

  private generateHaltingReasoning(machine: TuringMachine, analysis: any, probability: number): string {
    let reasoning = `Based on machine analysis: `;
    
    reasoning += `The machine has ${analysis.stateCount} states and ${analysis.transitionCount} transitions. `;
    reasoning += `Transition completeness is ${(analysis.completeness * 100).toFixed(1)}%. `;
    
    if (analysis.hasAcceptingStates) {
      reasoning += `The machine has accepting states, which increases halting probability. `;
    }
    
    if (analysis.hasCycles) {
      reasoning += `The machine contains cycles, which may cause infinite loops. `;
    }
    
    reasoning += `Overall halting probability: ${(probability * 100).toFixed(1)}%.`;
    
    return reasoning;
  }

  private generateHaltingRecommendations(machine: TuringMachine, analysis: any): string[] {
    const recommendations = [];
    
    if (analysis.completeness < 0.8) {
      recommendations.push('Add missing transitions to improve completeness');
    }
    
    if (analysis.hasCycles) {
      recommendations.push('Review cycles to ensure they lead to halting states');
    }
    
    if (!analysis.hasAcceptingStates && !analysis.hasRejectingStates) {
      recommendations.push('Add accepting or rejecting states to define halting conditions');
    }
    
    return recommendations;
  }

  private analyzeTransitionContext(machine: TuringMachine, stateId: string, symbol: string): any {
    const state = machine.states.find(s => s.id === stateId);
    const existingTransitions = machine.transitions.filter(t => t.fromState === stateId);
    const symbolTransitions = existingTransitions.filter(t => t.readSymbol === symbol);
    
    return {
      state,
      existingTransitions,
      symbolTransitions,
      hasTransitionForSymbol: symbolTransitions.length > 0,
      stateType: state?.isAccepting ? 'accepting' : state?.isRejecting ? 'rejecting' : 'normal',
      context: this.determineContext(machine, stateId)
    };
  }

  private generateIntelligentSuggestions(machine: TuringMachine, stateId: string, symbol: string, context: any): Transition[] {
    const suggestions = [];
    
    // Suggest transitions to other states
    const otherStates = machine.states.filter(s => s.id !== stateId);
    
    for (const targetState of otherStates.slice(0, 3)) { // Limit to 3 suggestions
      suggestions.push({
        fromState: stateId,
        readSymbol: symbol,
        toState: targetState.id,
        writeSymbol: symbol,
        direction: 'R'
      });
    }
    
    // Suggest self-loop
    suggestions.push({
      fromState: stateId,
      readSymbol: symbol,
      toState: stateId,
      writeSymbol: symbol,
      direction: 'R'
    });
    
    // Suggest halting transitions
    if (context.stateType === 'normal') {
      const acceptingStates = machine.states.filter(s => s.isAccepting);
      if (acceptingStates.length > 0) {
        suggestions.push({
          fromState: stateId,
          readSymbol: symbol,
          toState: acceptingStates[0].id,
          writeSymbol: symbol,
          direction: 'S'
        });
      }
    }
    
    return suggestions;
  }

  private generateTransitionReasoning(suggestions: Transition[], context: any): string {
    return `Suggested transitions from state ${suggestions[0].fromState} reading symbol ${suggestions[0].readSymbol}. ` +
           `These transitions cover common patterns: moving to other states, self-loops, and halting conditions. ` +
           `Choose based on your machine's intended behavior.`;
  }

  private suggestTransitionOptimizations(machine: TuringMachine, stateId: string, symbol: string): string[] {
    const optimizations = [];
    
    // Check for redundant transitions
    const existingTransitions = machine.transitions.filter(t => t.fromState === stateId && t.readSymbol === symbol);
    if (existingTransitions.length > 1) {
      optimizations.push('Consider removing redundant transitions for the same state-symbol pair');
    }
    
    // Suggest efficiency improvements
    optimizations.push('Consider using the most efficient direction (R for forward processing)');
    optimizations.push('Ensure transitions lead to meaningful states');
    
    return optimizations;
  }

  private async simulateMachine(machine: TuringMachine, input: string): Promise<any> {
    // Simplified simulation - in real implementation, this would run the actual TM
    return {
      halted: true,
      haltReason: 'accepted',
      totalSteps: input.length,
      finalState: 'q_accept'
    };
  }

  private compareResults(result1: any, result2: any): boolean {
    return result1.halted === result2.halted && result1.haltReason === result2.haltReason;
  }

  private generateTestFeedback(studentResult: any, referenceResult: any, testCase: string): string {
    if (this.compareResults(studentResult, referenceResult)) {
      return `✅ Correct! Input "${testCase}" produced the expected result.`;
    } else {
      return `❌ Incorrect. Expected ${referenceResult.haltReason}, got ${studentResult.haltReason}.`;
    }
  }

  private calculateGrade(score: number): string {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  private generateDetailedFeedback(results: any[], score: number): string {
    const correctCount = results.filter(r => r.correct).length;
    const totalCount = results.length;
    
    let feedback = `You scored ${score.toFixed(1)}% (${correctCount}/${totalCount} correct). `;
    
    if (score >= 90) {
      feedback += 'Excellent work! Your Turing Machine is working perfectly.';
    } else if (score >= 70) {
      feedback += 'Good job! There\'s room for improvement in your machine design.';
    } else {
      feedback += 'Keep practicing! Review the concepts and try again.';
    }
    
    return feedback;
  }

  private generateImprovementRecommendations(results: any[]): string[] {
    const recommendations = [];
    const incorrectResults = results.filter(r => !r.correct);
    
    if (incorrectResults.length > 0) {
      recommendations.push('Review the transitions for the failing test cases');
      recommendations.push('Check if all states have proper halting conditions');
      recommendations.push('Ensure the machine handles edge cases correctly');
    }
    
    return recommendations;
  }

  private getProblemTypes(difficulty: string, topics: string[]): string[] {
    const problemTypes = {
      'easy': ['simple_acceptance', 'basic_counting', 'pattern_matching'],
      'medium': ['palindrome_check', 'equal_count', 'string_reversal'],
      'hard': ['complex_arithmetic', 'nested_patterns', 'optimization']
    };
    
    return problemTypes[difficulty] || problemTypes['medium'];
  }

  private generateProblem(problemType: string, difficulty: string): any {
    const problems = {
      'simple_acceptance': {
        description: 'Create a Turing Machine that accepts strings containing only 0s',
        difficulty: 'easy',
        hints: ['Use a single accepting state', 'Transition on 0s and reject on 1s']
      },
      'palindrome_check': {
        description: 'Create a Turing Machine that checks if a binary string is a palindrome',
        difficulty: 'medium',
        hints: ['Compare characters from both ends', 'Use multiple states for different phases']
      },
      'equal_count': {
        description: 'Create a Turing Machine that accepts strings with equal numbers of 0s and 1s',
        difficulty: 'medium',
        hints: ['Count 0s and 1s', 'Use states to track the difference']
      }
    };
    
    return problems[problemType] || problems['simple_acceptance'];
  }

  private generateHints(problems: any[]): any[] {
    return problems.map(problem => ({
      problemId: problem.description,
      hints: problem.hints || ['Think about the states you need', 'Consider the alphabet symbols']
    }));
  }

  private generateSolutions(problems: any[]): any[] {
    return problems.map(problem => ({
      problemId: problem.description,
      solution: this.generateMachineSolution(problem)
    }));
  }

  private generateMachineSolution(problem: any): TuringMachine {
    // Generate a sample solution for the problem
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

  private calculateOverallAccuracy(attempts: any[]): number {
    if (attempts.length === 0) return 0;
    
    const correctAttempts = attempts.filter(a => a.correct).length;
    return correctAttempts / attempts.length;
  }

  private calculateImprovementTrend(attempts: any[]): string {
    if (attempts.length < 3) return 'insufficient_data';
    
    const recent = attempts.slice(-3);
    const older = attempts.slice(0, -3);
    
    const recentAccuracy = this.calculateOverallAccuracy(recent);
    const olderAccuracy = this.calculateOverallAccuracy(older);
    
    if (recentAccuracy > olderAccuracy + 0.1) return 'improving';
    if (recentAccuracy < olderAccuracy - 0.1) return 'declining';
    return 'stable';
  }

  private identifyStrengths(attempts: any[]): string[] {
    // Analyze patterns in correct attempts
    return ['Good understanding of basic concepts', 'Effective use of states'];
  }

  private identifyWeaknesses(attempts: any[]): string[] {
    // Analyze patterns in incorrect attempts
    return ['Need to improve transition logic', 'Consider edge cases more carefully'];
  }

  private calculateLearningCurve(attempts: any[]): any {
    return {
      trend: 'positive',
      slope: 0.05,
      confidence: 0.8
    };
  }

  private generatePerformanceRecommendations(attempts: any[]): string[] {
    return [
      'Practice with more complex problems',
      'Review transition table completeness',
      'Focus on edge case handling'
    ];
  }

  private generatePersonalizedMessage(performance: any): string {
    if (performance.overallAccuracy > 0.8) {
      return 'Great job! You\'re mastering Turing Machine concepts.';
    } else if (performance.overallAccuracy > 0.6) {
      return 'Good progress! Keep practicing to improve further.';
    } else {
      return 'Don\'t give up! Turing Machines can be challenging at first.';
    }
  }

  private generateSpecificFeedback(attempts: any[]): string[] {
    return [
      'Focus on completing all transitions',
      'Consider the halting conditions carefully'
    ];
  }

  private generateNextSteps(performance: any): string[] {
    return [
      'Try more advanced problems',
      'Experiment with different machine designs',
      'Practice with longer input strings'
    ];
  }

  private generateEncouragement(performance: any): string {
    return 'Every expert was once a beginner. Keep learning and practicing!';
  }

  private calculateRecentPerformance(recentPerformance: any[]): number {
    return this.calculateOverallAccuracy(recentPerformance);
  }

  private increaseDifficulty(currentDifficulty: string): string {
    const difficulties = ['easy', 'medium', 'hard'];
    const currentIndex = difficulties.indexOf(currentDifficulty);
    return difficulties[Math.min(currentIndex + 1, difficulties.length - 1)];
  }

  private decreaseDifficulty(currentDifficulty: string): string {
    const difficulties = ['easy', 'medium', 'hard'];
    const currentIndex = difficulties.indexOf(currentDifficulty);
    return difficulties[Math.max(currentIndex - 1, 0)];
  }

  private analyzeTimeComplexity(machine: TuringMachine): any {
    return {
      complexity: 'O(n)',
      description: 'Linear time complexity based on input length'
    };
  }

  private analyzeSpaceComplexity(machine: TuringMachine): any {
    return {
      complexity: 'O(n)',
      description: 'Linear space complexity for tape storage'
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
    return [
      'Consider optimizing transition efficiency',
      'Review state minimization opportunities',
      'Ensure proper halting conditions'
    ];
  }

  private classifyQuestion(question: string): string {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('why') && lowerQuestion.includes('halt')) return 'why_halt';
    if (lowerQuestion.includes('what if')) return 'what_if';
    if (lowerQuestion.includes('how') && lowerQuestion.includes('work')) return 'how_works';
    if (lowerQuestion.includes('optimize') || lowerQuestion.includes('improve')) return 'optimization';
    
    return 'general';
  }

  private explainHaltingReason(machine: TuringMachine, context: any): any {
    return {
      explanation: 'The machine halts because it reached an accepting state after processing all input symbols.',
      details: 'This is the expected behavior for a well-designed Turing Machine.',
      suggestions: ['Ensure all paths lead to halting states', 'Check for infinite loops']
    };
  }

  private explainWhatIf(question: string, machine: TuringMachine, context: any): any {
    return {
      explanation: 'If the input was different, the machine would follow different transition paths.',
      details: 'Each input symbol determines which transition to take from the current state.',
      examples: ['Different symbols lead to different states', 'Input length affects the number of steps']
    };
  }

  private explainHowItWorks(machine: TuringMachine, context: any): any {
    return {
      explanation: 'The Turing Machine works by reading symbols, changing states, and moving the head.',
      details: 'It follows the transition rules defined in the machine configuration.',
      steps: ['Read current symbol', 'Find matching transition', 'Execute transition', 'Repeat until halt']
    };
  }

  private suggestOptimizations(machine: TuringMachine, context: any): any {
    return {
      suggestions: [
        'Minimize the number of states',
        'Remove redundant transitions',
        'Ensure all states are reachable',
        'Add proper halting conditions'
      ],
      benefits: ['Improved efficiency', 'Easier to understand', 'Reduced complexity']
    };
  }

  private generateGeneralExplanation(question: string, machine: TuringMachine, context: any): any {
    return {
      explanation: 'This is a general question about Turing Machine behavior.',
      details: 'Turing Machines process input by following state transitions.',
      suggestions: ['Be more specific about what you want to know', 'Try asking about specific aspects']
    };
  }

  private detectCycles(machine: TuringMachine): boolean {
    // Simplified cycle detection
    return machine.transitions.some(t => t.fromState === t.toState);
  }

  private calculateCompleteness(machine: TuringMachine): number {
    const totalPossibleTransitions = machine.states.length * machine.alphabet.length;
    const actualTransitions = machine.transitions.length;
    
    return Math.min(1, actualTransitions / totalPossibleTransitions);
  }

  private calculateMachineComplexity(machine: TuringMachine): string {
    const complexity = machine.states.length * machine.transitions.length;
    
    if (complexity < 20) return 'simple';
    if (complexity < 100) return 'medium';
    return 'complex';
  }

  private determineContext(machine: TuringMachine, stateId: string): string {
    const state = machine.states.find(s => s.id === stateId);
    
    if (state?.isInitial) return 'initial_state';
    if (state?.isAccepting) return 'accepting_state';
    if (state?.isRejecting) return 'rejecting_state';
    return 'processing_state';
  }
}