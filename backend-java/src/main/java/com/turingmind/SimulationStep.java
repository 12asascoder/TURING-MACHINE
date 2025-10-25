package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * Represents a single step in the simulation
 */
public class SimulationStep {
    @JsonProperty("stepNumber")
    private int stepNumber;
    
    @JsonProperty("currentState")
    private String currentState;
    
    @JsonProperty("readSymbol")
    private String readSymbol;
    
    @JsonProperty("tapeSnapshot")
    private Tape.TapeSnapshot tapeSnapshot;
    
    @JsonProperty("transition")
    private Transition transition;
    
    @JsonProperty("newState")
    private String newState;
    
    @JsonProperty("action")
    private String action;
    
    @JsonProperty("halted")
    private boolean halted;
    
    @JsonProperty("haltReason")
    private String haltReason;

    public SimulationStep(int stepNumber, String currentState, String readSymbol, 
                        Tape.TapeSnapshot tapeSnapshot) {
        this.stepNumber = stepNumber;
        this.currentState = currentState;
        this.readSymbol = readSymbol;
        this.tapeSnapshot = tapeSnapshot;
    }

    // Getters and setters
    public int getStepNumber() { return stepNumber; }
    public String getCurrentState() { return currentState; }
    public String getReadSymbol() { return readSymbol; }
    public Tape.TapeSnapshot getTapeSnapshot() { return tapeSnapshot; }
    
    public Transition getTransition() { return transition; }
    public void setTransition(Transition transition) { this.transition = transition; }
    
    public String getNewState() { return newState; }
    public void setNewState(String newState) { this.newState = newState; }
    
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    
    public boolean isHalted() { return halted; }
    public void setHalted(boolean halted) { this.halted = halted; }
    
    public String getHaltReason() { return haltReason; }
    public void setHaltReason(String haltReason) { this.haltReason = haltReason; }
}
