package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * Complete simulation result
 */
public class SimulationResult {
    @JsonProperty("steps")
    private List<SimulationStep> steps;
    
    @JsonProperty("halted")
    private boolean halted;
    
    @JsonProperty("haltReason")
    private String haltReason;
    
    @JsonProperty("totalSteps")
    private int totalSteps;
    
    @JsonProperty("finalState")
    private String finalState;
    
    @JsonProperty("finalTape")
    private Tape.TapeSnapshot finalTape;

    public SimulationResult(List<SimulationStep> steps, boolean halted, String haltReason,
                          int totalSteps, String finalState, Tape.TapeSnapshot finalTape) {
        this.steps = steps;
        this.halted = halted;
        this.haltReason = haltReason;
        this.totalSteps = totalSteps;
        this.finalState = finalState;
        this.finalTape = finalTape;
    }

    // Getters
    public List<SimulationStep> getSteps() { return steps; }
    public boolean isHalted() { return halted; }
    public String getHaltReason() { return haltReason; }
    public int getTotalSteps() { return totalSteps; }
    public String getFinalState() { return finalState; }
    public Tape.TapeSnapshot getFinalTape() { return finalTape; }
}
