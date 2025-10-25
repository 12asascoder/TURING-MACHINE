package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.*;

/**
 * Core Turing Machine class that represents the complete machine configuration
 */
public class TuringMachine {
    @JsonProperty("states")
    private List<State> states;
    
    @JsonProperty("transitions")
    private List<Transition> transitions;
    
    @JsonProperty("alphabet")
    private Set<String> alphabet;
    
    @JsonProperty("blankSymbol")
    private String blankSymbol;
    
    @JsonProperty("initialState")
    private String initialState;

    // Default constructor for JSON deserialization
    public TuringMachine() {
        this.states = new ArrayList<>();
        this.transitions = new ArrayList<>();
        this.alphabet = new HashSet<>();
        this.blankSymbol = "_";
    }

    public TuringMachine(List<State> states, List<Transition> transitions, 
                        Set<String> alphabet, String blankSymbol, String initialState) {
        this.states = states != null ? states : new ArrayList<>();
        this.transitions = transitions != null ? transitions : new ArrayList<>();
        this.alphabet = alphabet != null ? alphabet : new HashSet<>();
        this.blankSymbol = blankSymbol != null ? blankSymbol : "_";
        this.initialState = initialState;
    }

    /**
     * Validate the Turing Machine configuration
     */
    public List<String> validate() {
        List<String> errors = new ArrayList<>();

        // Check if we have at least one state
        if (states.isEmpty()) {
            errors.add("Turing Machine must have at least one state");
        }

        // Check if initial state exists
        if (initialState == null || initialState.isEmpty()) {
            errors.add("Initial state must be specified");
        } else {
            boolean initialStateExists = states.stream()
                .anyMatch(state -> state.getId().equals(initialState));
            if (!initialStateExists) {
                errors.add("Initial state '" + initialState + "' does not exist");
            }
        }

        // Check for duplicate state IDs
        Set<String> stateIds = new HashSet<>();
        for (State state : states) {
            if (!stateIds.add(state.getId())) {
                errors.add("Duplicate state ID: " + state.getId());
            }
        }

        // Validate transitions
        for (Transition transition : transitions) {
            // Check if from state exists
            boolean fromStateExists = states.stream()
                .anyMatch(state -> state.getId().equals(transition.getFromState()));
            if (!fromStateExists) {
                errors.add("Transition references non-existent state: " + transition.getFromState());
            }

            // Check if to state exists
            boolean toStateExists = states.stream()
                .anyMatch(state -> state.getId().equals(transition.getToState()));
            if (!toStateExists) {
                errors.add("Transition references non-existent state: " + transition.getToState());
            }

            // Check for duplicate transitions (same from state and read symbol)
            long duplicateCount = transitions.stream()
                .filter(t -> t.getFromState().equals(transition.getFromState()) &&
                           t.getReadSymbol().equals(transition.getReadSymbol()))
                .count();
            if (duplicateCount > 1) {
                errors.add("Duplicate transition from state '" + transition.getFromState() + 
                          "' reading symbol '" + transition.getReadSymbol() + "'");
            }
        }

        return errors;
    }

    /**
     * Find a transition for the given state and symbol
     */
    public Optional<Transition> findTransition(String stateId, String symbol) {
        return transitions.stream()
            .filter(t -> t.getFromState().equals(stateId) && t.getReadSymbol().equals(symbol))
            .findFirst();
    }

    /**
     * Get state by ID
     */
    public Optional<State> getState(String stateId) {
        return states.stream()
            .filter(state -> state.getId().equals(stateId))
            .findFirst();
    }

    /**
     * Get all accepting states
     */
    public List<State> getAcceptingStates() {
        return states.stream()
            .filter(State::isAccepting)
            .toList();
    }

    /**
     * Get all rejecting states
     */
    public List<State> getRejectingStates() {
        return states.stream()
            .filter(State::isRejecting)
            .toList();
    }

    /**
     * Get the initial state object
     */
    public Optional<State> getInitialStateObject() {
        return getState(initialState);
    }

    // Getters and setters
    public List<State> getStates() { return states; }
    public void setStates(List<State> states) { this.states = states; }

    public List<Transition> getTransitions() { return transitions; }
    public void setTransitions(List<Transition> transitions) { this.transitions = transitions; }

    public Set<String> getAlphabet() { return alphabet; }
    public void setAlphabet(Set<String> alphabet) { this.alphabet = alphabet; }

    public String getBlankSymbol() { return blankSymbol; }
    public void setBlankSymbol(String blankSymbol) { this.blankSymbol = blankSymbol; }

    public String getInitialState() { return initialState; }
    public void setInitialState(String initialState) { this.initialState = initialState; }

    @Override
    public String toString() {
        return String.format("TuringMachine{states=%d, transitions=%d, alphabet=%s, initial='%s'}", 
                           states.size(), transitions.size(), alphabet, initialState);
    }
}
