package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.*;

/**
 * Simulator class that executes Turing Machine computations
 */
public class Simulator {
    private TuringMachine machine;
    private Tape tape;
    private String currentState;
    private int stepCount;
    private boolean halted;
    private String haltReason;
    private List<SimulationStep> steps;

    public Simulator(TuringMachine machine, String input) {
        this.machine = machine;
        this.tape = new Tape(input, machine.getBlankSymbol());
        this.currentState = machine.getInitialState();
        this.stepCount = 0;
        this.halted = false;
        this.haltReason = null;
        this.steps = new ArrayList<>();
    }

    /**
     * Execute one step of the simulation
     */
    public SimulationStep step() {
        if (halted) {
            throw new IllegalStateException("Simulation has already halted");
        }

        stepCount++;
        String readSymbol = tape.read();
        
        // Create step record
        SimulationStep step = new SimulationStep(
            stepCount,
            currentState,
            readSymbol,
            tape.getSnapshot()
        );

        // Find applicable transition
        Optional<Transition> transition = machine.findTransition(currentState, readSymbol);
        
        if (transition.isPresent()) {
            Transition t = transition.get();
            
            // Execute transition
            tape.write(t.getWriteSymbol());
            tape.move(t.getDirection());
            currentState = t.getToState();
            
            step.setTransition(t);
            step.setAction("Transition executed");
            
            // Check if we're in a halting state
            Optional<State> state = machine.getState(currentState);
            if (state.isPresent()) {
                State s = state.get();
                if (s.isAccepting()) {
                    halt("ACCEPT");
                } else if (s.isRejecting()) {
                    halt("REJECT");
                }
            }
        } else {
            // No transition found - halt
            halt("NO_TRANSITION");
        }

        step.setNewState(currentState);
        step.setHalted(halted);
        step.setHaltReason(haltReason);
        
        steps.add(step);
        return step;
    }

    /**
     * Run the simulation until it halts or max steps reached
     */
    public SimulationResult run(int maxSteps) {
        while (!halted && stepCount < maxSteps) {
            step();
        }
        
        if (!halted && stepCount >= maxSteps) {
            halt("MAX_STEPS_EXCEEDED");
        }
        
        return new SimulationResult(
            steps,
            halted,
            haltReason,
            stepCount,
            currentState,
            tape.getSnapshot()
        );
    }

    /**
     * Halt the simulation with a reason
     */
    private void halt(String reason) {
        halted = true;
        haltReason = reason;
    }

    /**
     * Reset the simulation to initial state
     */
    public void reset(String input) {
        this.tape = new Tape(input, machine.getBlankSymbol());
        this.currentState = machine.getInitialState();
        this.stepCount = 0;
        this.halted = false;
        this.haltReason = null;
        this.steps.clear();
    }

    /**
     * Execute one step and return true if more steps are possible
     */
    public boolean stepForward() {
        if (halted) {
            return false;
        }
        step();
        return !halted;
    }
    
    /**
     * Get description of the last transition executed
     */
    public String getLastTransitionDescription() {
        if (steps.isEmpty()) {
            return "No transitions executed yet";
        }
        
        SimulationStep lastStep = steps.get(steps.size() - 1);
        if (lastStep.getTransition() != null) {
            Transition t = lastStep.getTransition();
            return String.format("δ(%s, %s) = (%s, %s, %s)",
                t.getFromState(), t.getReadSymbol(),
                t.getToState(), t.getWriteSymbol(), t.getDirection());
        } else {
            return "No transition found - simulation halted";
        }
    }

    // Getters
    public TuringMachine getMachine() { return machine; }
    public Tape getTape() { return tape; }
    public String getCurrentState() { return currentState; }
    public int getStepCount() { return stepCount; }
    public boolean isHalted() { return halted; }
    public String getHaltReason() { return haltReason; }
    public List<SimulationStep> getSteps() { return steps; }

}
