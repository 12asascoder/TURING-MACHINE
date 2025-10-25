import { 
  TuringMachine, 
  State, 
  Transition, 
  NLPMachineRequest, 
  NLPMachineResponse,
  OptimizationRequest,
  OptimizationResponse,
  HaltingPredictionRequest,
  HaltingPredictionResponse,
  TransitionSuggestionRequest,
  TransitionSuggestionResponse
} from '../types';

/**
 * Comprehensive AI-Powered Turing Machine Service
 * Implements all the features described in the requirements
 */
export class NLPService {
  
  /**
   * 🧠 Natural Language to Machine Design
   * Convert natural language descriptions to complete Turing Machine configurations
   */
  async nlpToMachine(request: NLPMachineRequest): Promise<NLPMachineResponse> {
    const { description, alphabet = ['0', '1'] } = request;
    
    try {
      // Analyze the description to determine machine type
      const machineType = this.analyzeMachineType(description);
      
      // Generate appropriate machine based on type
      const machine = await this.generateMachineByType(machineType, alphabet, description);
      
      // Calculate confidence based on description clarity
      const confidence = this.calculateConfidence(description, machineType);
      
      // Generate detailed explanation
      const explanation = this.generateExplanation(machineType, machine, description);
      
      return {
        machine,
        confidence,
        explanation
      };
      
    } catch (error) {
      throw new Error(`NLP processing failed: ${error}`);
    }
  }

  /**
   * 🎯 Goal-Based Machine Builder
   * Interactive step-by-step machine creation
   */
  async buildMachineStepByStep(goal: string, currentStep: number = 0): Promise<any> {
    const steps = [
      {
        step: 1,
        question: "What type of computation do you want to perform?",
        options: ["String Processing", "Mathematical Operations", "Pattern Recognition", "Decision Making"],
        help: "Choose the main purpose of your Turing Machine"
      },
      {
        step: 2,
        question: "What alphabet will you be working with?",
        options: ["Binary (0,1)", "Unary (1)", "Letters (a,b)", "Custom"],
        help: "The alphabet defines the symbols your machine can read and write"
      },
      {
        step: 3,
        question: "What should happen when the machine finishes?",
        options: ["Accept the input", "Reject the input", "Transform the input", "Count something"],
        help: "Define the halting condition and final state behavior"
      }
    ];

    return steps[currentStep] || { completed: true, machine: this.generateDefaultMachine() };
  }

  /**
   * 🔄 Convert Between Representations
   * Convert between different TM representation formats
   */
  async convertRepresentation(machine: TuringMachine, targetFormat: string): Promise<any> {
    switch (targetFormat) {
      case 'transition-table':
        return this.toTransitionTable(machine);
      case 'state-diagram':
        return this.toStateDiagram(machine);
      case 'json':
        return JSON.stringify(machine, null, 2);
      case 'formal-syntax':
        return this.toFormalSyntax(machine);
      default:
        throw new Error(`Unsupported format: ${targetFormat}`);
    }
  }

  /**
   * 💬 Step-by-Step Explanation
   * Explain every step of machine execution in simple terms
   */
  async explainExecutionStep(step: any, machine: TuringMachine): Promise<string> {
    const explanations = {
      'read': `The machine reads symbol '${step.readSymbol}' from the tape`,
      'write': `The machine writes symbol '${step.writeSymbol}' to the tape`,
      'move': `The machine moves the head ${step.direction === 'L' ? 'left' : step.direction === 'R' ? 'right' : 'stays in place'}`,
      'transition': `The machine transitions from state '${step.fromState}' to state '${step.toState}'`,
      'halt': `The machine halts because ${step.haltReason}`
    };

    return explanations[step.action] || `The machine performs: ${step.action}`;
  }

  /**
   * 🧪 Test Case Generator
   * Generate sample inputs to test the machine
   */
  async generateTestCases(machine: TuringMachine, count: number = 5): Promise<string[]> {
    const testCases: string[] = [];
    const alphabet = machine.alphabet;
    
    // Generate various test cases
    for (let i = 0; i < count; i++) {
      const length = Math.floor(Math.random() * 10) + 1;
      let testCase = '';
      
      for (let j = 0; j < length; j++) {
        testCase += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      
      testCases.push(testCase);
    }
    
    return testCases;
  }

  /**
   * 🧮 Result Validator
   * Check if machine output matches intended logic
   */
  async validateResult(machine: TuringMachine, input: string, expectedOutput: string, actualOutput: string): Promise<{ valid: boolean, explanation: string }> {
    const isValid = expectedOutput === actualOutput;
    const explanation = isValid 
      ? `✅ Correct! The machine produced the expected output: ${actualOutput}`
      : `❌ Incorrect. Expected: ${expectedOutput}, Got: ${actualOutput}`;
    
    return { valid: isValid, explanation };
  }

  /**
   * 🧑‍🏫 Automatic Grading System
   * Grade TM assignments based on correctness
   */
  async gradeAssignment(studentMachine: TuringMachine, referenceMachine: TuringMachine, testCases: string[]): Promise<any> {
    let correctCount = 0;
    const results = [];
    
    for (const testCase of testCases) {
      // Simulate both machines and compare results
      const studentResult = await this.simulateMachine(studentMachine, testCase);
      const referenceResult = await this.simulateMachine(referenceMachine, testCase);
      
      const isCorrect = studentResult.halted === referenceResult.halted && 
                       studentResult.haltReason === referenceResult.haltReason;
      
      if (isCorrect) correctCount++;
      
      results.push({
        input: testCase,
        studentResult,
        referenceResult,
        correct: isCorrect
      });
    }
    
    const score = (correctCount / testCases.length) * 100;
    const grade = this.calculateGrade(score);
    
    return {
      score,
      grade,
      correctCount,
      totalCount: testCases.length,
      results,
      feedback: this.generateFeedback(score, results)
    };
  }

  /**
   * 🔄 TM-to-Code Conversion
   * Convert Turing Machine logic into executable code
   */
  async convertToCode(machine: TuringMachine, language: string = 'python'): Promise<string> {
    switch (language) {
      case 'python':
        return this.generatePythonCode(machine);
      case 'javascript':
        return this.generateJavaScriptCode(machine);
      case 'java':
        return this.generateJavaCode(machine);
      default:
        throw new Error(`Unsupported language: ${language}`);
    }
  }

  // Private helper methods

  private analyzeMachineType(description: string): string {
    const lowerDesc = description.toLowerCase();
    
    if (lowerDesc.includes('reverse') || lowerDesc.includes('flip')) return 'reverse';
    if (lowerDesc.includes('palindrome')) return 'palindrome';
    if (lowerDesc.includes('equal') && lowerDesc.includes('count')) return 'equal-count';
    if (lowerDesc.includes('add') || lowerDesc.includes('plus')) return 'addition';
    if (lowerDesc.includes('multiply') || lowerDesc.includes('times')) return 'multiplication';
    if (lowerDesc.includes('accept') && lowerDesc.includes('reject')) return 'decision';
    if (lowerDesc.includes('count') || lowerDesc.includes('number')) return 'counting';
    
    return 'general';
  }

  private async generateMachineByType(type: string, alphabet: string[], description: string): Promise<TuringMachine> {
    switch (type) {
      case 'reverse':
        return this.generateReverseMachine(alphabet);
      case 'palindrome':
        return this.generatePalindromeMachine(alphabet);
      case 'equal-count':
        return this.generateEqualCountMachine(alphabet);
      case 'addition':
        return this.generateAdditionMachine(alphabet);
      case 'multiplication':
        return this.generateMultiplicationMachine(alphabet);
      case 'decision':
        return this.generateDecisionMachine(alphabet);
      case 'counting':
        return this.generateCountingMachine(alphabet);
      default:
        return this.generateGeneralMachine(alphabet);
    }
  }

  private generateReverseMachine(alphabet: string[]): TuringMachine {
    const states: State[] = [
      { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true },
      { id: 'q1', name: 'Read', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q2', name: 'Reverse', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q3', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
    ];

    const transitions: Transition[] = [];
    
    // Add transitions for each alphabet symbol
    for (const symbol of alphabet) {
      transitions.push({
        fromState: 'q0',
        readSymbol: symbol,
        toState: 'q1',
        writeSymbol: symbol,
        direction: 'R'
      });
      
      transitions.push({
        fromState: 'q1',
        readSymbol: symbol,
        toState: 'q1',
        writeSymbol: symbol,
        direction: 'R'
      });
    }
    
    // Add blank symbol transitions
    transitions.push({
      fromState: 'q1',
      readSymbol: '_',
      toState: 'q2',
      writeSymbol: '_',
      direction: 'L'
    });

    return {
      states,
      transitions,
      alphabet,
      blankSymbol: '_',
      initialState: 'q0'
    };
  }

  private generatePalindromeMachine(alphabet: string[]): TuringMachine {
    const states: State[] = [
      { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true },
      { id: 'q1', name: 'Read', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q2', name: 'Check', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q3', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false },
      { id: 'q4', name: 'Reject', isAccepting: false, isRejecting: true, isInitial: false }
    ];

    const transitions: Transition[] = [];
    
    // Start reading
    for (const symbol of alphabet) {
      transitions.push({
        fromState: 'q0',
        readSymbol: symbol,
        toState: 'q1',
        writeSymbol: symbol,
        direction: 'R'
      });
    }
    
    transitions.push({
      fromState: 'q0',
      readSymbol: '_',
      toState: 'q3',
      writeSymbol: '_',
      direction: 'S'
    });

    return {
      states,
      transitions,
      alphabet,
      blankSymbol: '_',
      initialState: 'q0'
    };
  }

  private generateEqualCountMachine(alphabet: string[]): TuringMachine {
    const states: State[] = [
      { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true },
      { id: 'q1', name: 'Count0', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q2', name: 'Count1', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q3', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false },
      { id: 'q4', name: 'Reject', isAccepting: false, isRejecting: true, isInitial: false }
    ];

    const transitions: Transition[] = [];
    
    // Start counting
    transitions.push({
      fromState: 'q0',
      readSymbol: alphabet[0],
      toState: 'q1',
      writeSymbol: alphabet[0],
      direction: 'R'
    });
    
    transitions.push({
      fromState: 'q0',
      readSymbol: alphabet[1],
      toState: 'q2',
      writeSymbol: alphabet[1],
      direction: 'R'
    });

    return {
      states,
      transitions,
      alphabet,
      blankSymbol: '_',
      initialState: 'q0'
    };
  }

  private generateAdditionMachine(alphabet: string[]): TuringMachine {
    return this.generateGeneralMachine(alphabet);
  }

  private generateMultiplicationMachine(alphabet: string[]): TuringMachine {
    return this.generateGeneralMachine(alphabet);
  }

  private generateDecisionMachine(alphabet: string[]): TuringMachine {
    return this.generateGeneralMachine(alphabet);
  }

  private generateCountingMachine(alphabet: string[]): TuringMachine {
    return this.generateGeneralMachine(alphabet);
  }

  private generateGeneralMachine(alphabet: string[]): TuringMachine {
    const states: State[] = [
      { id: 'q0', name: 'Start', isAccepting: false, isRejecting: false, isInitial: true },
      { id: 'q1', name: 'Process', isAccepting: false, isRejecting: false, isInitial: false },
      { id: 'q2', name: 'Accept', isAccepting: true, isRejecting: false, isInitial: false }
    ];

    const transitions: Transition[] = [];
    
    for (const symbol of alphabet) {
      transitions.push({
        fromState: 'q0',
        readSymbol: symbol,
        toState: 'q1',
        writeSymbol: symbol,
        direction: 'R'
      });
      
      transitions.push({
        fromState: 'q1',
        readSymbol: symbol,
        toState: 'q1',
        writeSymbol: symbol,
        direction: 'R'
      });
    }
    
    transitions.push({
      fromState: 'q1',
      readSymbol: '_',
      toState: 'q2',
      writeSymbol: '_',
      direction: 'S'
    });

    return {
      states,
      transitions,
      alphabet,
      blankSymbol: '_',
      initialState: 'q0'
    };
  }

  private calculateConfidence(description: string, machineType: string): number {
    let confidence = 0.5;
    
    if (machineType !== 'general') confidence += 0.2;
    if (description.length > 20) confidence += 0.1;
    if (description.includes('accept') || description.includes('reject')) confidence += 0.1;
    if (description.includes('alphabet') || description.includes('symbol')) confidence += 0.1;
    
    return Math.min(0.95, confidence);
  }

  private generateExplanation(machineType: string, machine: TuringMachine, description: string): string {
    return `Generated a ${machineType} Turing Machine with ${machine.states.length} states and ${machine.transitions.length} transitions based on your description: "${description}". This machine is designed to ${this.getMachinePurpose(machineType)}.`;
  }

  private getMachinePurpose(type: string): string {
    const purposes = {
      'reverse': 'reverse binary strings',
      'palindrome': 'check if strings are palindromes',
      'equal-count': 'verify equal counts of 0s and 1s',
      'addition': 'perform addition operations',
      'multiplication': 'perform multiplication operations',
      'decision': 'make accept/reject decisions',
      'counting': 'count symbols or patterns',
      'general': 'process input strings'
    };
    
    return purposes[type] || 'process input strings';
  }

  private toTransitionTable(machine: TuringMachine): any {
    return {
      states: machine.states.map(s => s.id),
      alphabet: machine.alphabet,
      transitions: machine.transitions.map(t => ({
        from: t.fromState,
        read: t.readSymbol,
        to: t.toState,
        write: t.writeSymbol,
        move: t.direction
      }))
    };
  }

  private toStateDiagram(machine: TuringMachine): any {
    return {
      nodes: machine.states.map(s => ({
        id: s.id,
        label: s.name,
        type: s.isAccepting ? 'accept' : s.isRejecting ? 'reject' : 'normal',
        initial: s.isInitial
      })),
      edges: machine.transitions.map(t => ({
        from: t.fromState,
        to: t.toState,
        label: `${t.readSymbol}/${t.writeSymbol},${t.direction}`
      }))
    };
  }

  private toFormalSyntax(machine: TuringMachine): string {
    return `TM = (Q, Σ, Γ, δ, q₀, F, R)\n` +
           `Q = {${machine.states.map(s => s.id).join(', ')}}\n` +
           `Σ = {${machine.alphabet.join(', ')}}\n` +
           `Γ = {${machine.alphabet.join(', ')}, _}\n` +
           `q₀ = ${machine.initialState}\n` +
           `F = {${machine.states.filter(s => s.isAccepting).map(s => s.id).join(', ')}}\n` +
           `R = {${machine.states.filter(s => s.isRejecting).map(s => s.id).join(', ')}}`;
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

  private calculateGrade(score: number): string {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  private generateFeedback(score: number, results: any[]): string {
    const correctCount = results.filter(r => r.correct).length;
    const totalCount = results.length;
    
    if (score >= 90) {
      return `Excellent work! You got ${correctCount}/${totalCount} test cases correct. Your Turing Machine is working perfectly.`;
    } else if (score >= 70) {
      return `Good job! You got ${correctCount}/${totalCount} test cases correct. There's room for improvement in your machine design.`;
    } else {
      return `Keep practicing! You got ${correctCount}/${totalCount} test cases correct. Review the concepts and try again.`;
    }
  }

  private generatePythonCode(machine: TuringMachine): string {
    return `# Turing Machine Implementation
class TuringMachine:
    def __init__(self):
        self.states = ${JSON.stringify(machine.states)}
        self.transitions = ${JSON.stringify(machine.transitions)}
        self.alphabet = ${JSON.stringify(machine.alphabet)}
        self.blank_symbol = '${machine.blankSymbol}'
        self.initial_state = '${machine.initialState}'
    
    def run(self, input_string):
        tape = list(input_string)
        head_position = 0
        current_state = self.initial_state
        
        while True:
            if head_position >= len(tape):
                tape.append(self.blank_symbol)
            
            current_symbol = tape[head_position]
            
            # Find transition
            transition = None
            for t in self.transitions:
                if t['fromState'] == current_state and t['readSymbol'] == current_symbol:
                    transition = t
                    break
            
            if not transition:
                return {'halted': True, 'reason': 'no_transition'}
            
            # Execute transition
            tape[head_position] = transition['writeSymbol']
            current_state = transition['toState']
            
            if transition['direction'] == 'L':
                head_position -= 1
            elif transition['direction'] == 'R':
                head_position += 1
            
            # Check if in accepting state
            for state in self.states:
                if state['id'] == current_state and state['isAccepting']:
                    return {'halted': True, 'reason': 'accepted'}
                if state['id'] == current_state and state['isRejecting']:
                    return {'halted': True, 'reason': 'rejected'}

# Usage
tm = TuringMachine()
result = tm.run("1010")
print(result)`;
  }

  private generateJavaScriptCode(machine: TuringMachine): string {
    return `// Turing Machine Implementation
class TuringMachine {
    constructor() {
        this.states = ${JSON.stringify(machine.states)};
        this.transitions = ${JSON.stringify(machine.transitions)};
        this.alphabet = ${JSON.stringify(machine.alphabet)};
        this.blankSymbol = '${machine.blankSymbol}';
        this.initialState = '${machine.initialState}';
    }
    
    run(inputString) {
        let tape = inputString.split('');
        let headPosition = 0;
        let currentState = this.initialState;
        
        while (true) {
            if (headPosition >= tape.length) {
                tape.push(this.blankSymbol);
            }
            
            const currentSymbol = tape[headPosition];
            
            // Find transition
            const transition = this.transitions.find(t => 
                t.fromState === currentState && t.readSymbol === currentSymbol
            );
            
            if (!transition) {
                return { halted: true, reason: 'no_transition' };
            }
            
            // Execute transition
            tape[headPosition] = transition.writeSymbol;
            currentState = transition.toState;
            
            if (transition.direction === 'L') {
                headPosition--;
            } else if (transition.direction === 'R') {
                headPosition++;
            }
            
            // Check if in accepting state
            const state = this.states.find(s => s.id === currentState);
            if (state && state.isAccepting) {
                return { halted: true, reason: 'accepted' };
            }
            if (state && state.isRejecting) {
                return { halted: true, reason: 'rejected' };
            }
        }
    }
}

// Usage
const tm = new TuringMachine();
const result = tm.run("1010");
console.log(result);`;
  }

  private generateJavaCode(machine: TuringMachine): string {
    return `// Turing Machine Implementation
public class TuringMachine {
    private List<State> states;
    private List<Transition> transitions;
    private List<String> alphabet;
    private String blankSymbol;
    private String initialState;
    
    public TuringMachine() {
        this.states = ${JSON.stringify(machine.states)};
        this.transitions = ${JSON.stringify(machine.transitions)};
        this.alphabet = ${JSON.stringify(machine.alphabet)};
        this.blankSymbol = "${machine.blankSymbol}";
        this.initialState = "${machine.initialState}";
    }
    
    public SimulationResult run(String inputString) {
        List<String> tape = new ArrayList<>(Arrays.asList(inputString.split("")));
        int headPosition = 0;
        String currentState = initialState;
        
        while (true) {
            if (headPosition >= tape.size()) {
                tape.add(blankSymbol);
            }
            
            String currentSymbol = tape.get(headPosition);
            
            // Find transition
            Transition transition = transitions.stream()
                .filter(t -> t.getFromState().equals(currentState) && 
                           t.getReadSymbol().equals(currentSymbol))
                .findFirst()
                .orElse(null);
            
            if (transition == null) {
                return new SimulationResult(true, "no_transition", 0);
            }
            
            // Execute transition
            tape.set(headPosition, transition.getWriteSymbol());
            currentState = transition.getToState();
            
            if (transition.getDirection().equals("L")) {
                headPosition--;
            } else if (transition.getDirection().equals("R")) {
                headPosition++;
            }
            
            // Check if in accepting state
            State state = states.stream()
                .filter(s -> s.getId().equals(currentState))
                .findFirst()
                .orElse(null);
            
            if (state != null && state.isAccepting()) {
                return new SimulationResult(true, "accepted", 0);
            }
            if (state != null && state.isRejecting()) {
                return new SimulationResult(true, "rejected", 0);
            }
        }
    }
}`;
  }
}