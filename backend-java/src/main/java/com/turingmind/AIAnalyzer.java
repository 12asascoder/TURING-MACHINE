package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.*;

/**
 * AI Analyzer for Turing Machine analysis and optimization
 */
public class AIAnalyzer {
    
    /**
     * Analyze a Turing Machine for potential issues and optimizations
     */
    public AnalysisResult analyze(TuringMachine machine) {
        List<String> warnings = new ArrayList<>();
        List<String> suggestions = new ArrayList<>();
        Map<String, Object> metrics = new HashMap<>();
        
        // Basic metrics
        metrics.put("stateCount", machine.getStates().size());
        metrics.put("transitionCount", machine.getTransitions().size());
        metrics.put("alphabetSize", machine.getAlphabet().size());
        
        // Check for unreachable states
        Set<String> reachableStates = findReachableStates(machine);
        Set<String> unreachableStates = new HashSet<>();
        for (State state : machine.getStates()) {
            if (!reachableStates.contains(state.getId())) {
                unreachableStates.add(state.getId());
            }
        }
        
        if (!unreachableStates.isEmpty()) {
            warnings.add("Unreachable states detected: " + unreachableStates);
            suggestions.add("Consider removing unreachable states to simplify the machine");
        }
        
        // Check for dead states
        Set<String> deadStates = findDeadStates(machine);
        if (!deadStates.isEmpty()) {
            warnings.add("Dead states detected: " + deadStates);
            suggestions.add("Consider removing dead states or adding transitions");
        }
        
        // Check for equivalent states
        List<Set<String>> equivalentGroups = findEquivalentStates(machine);
        if (!equivalentGroups.isEmpty()) {
            suggestions.add("Found " + equivalentGroups.size() + " groups of equivalent states that could be merged");
        }
        
        // Check for missing transitions
        List<String> missingTransitions = findMissingTransitions(machine);
        if (!missingTransitions.isEmpty()) {
            warnings.add("Missing transitions detected for some state-symbol pairs");
            suggestions.add("Consider adding transitions for complete coverage");
        }
        
        // Calculate complexity metrics
        double complexity = calculateComplexity(machine);
        metrics.put("complexity", complexity);
        
        // Estimate halting probability
        double haltingProbability = estimateHaltingProbability(machine);
        metrics.put("haltingProbability", haltingProbability);
        
        return new AnalysisResult(warnings, suggestions, metrics);
    }
    
    /**
     * Find states that are reachable from the initial state
     */
    private Set<String> findReachableStates(TuringMachine machine) {
        Set<String> reachable = new HashSet<>();
        Queue<String> queue = new LinkedList<>();
        
        queue.add(machine.getInitialState());
        reachable.add(machine.getInitialState());
        
        while (!queue.isEmpty()) {
            String currentState = queue.poll();
            
            // Find all transitions from current state
            for (Transition transition : machine.getTransitions()) {
                if (transition.getFromState().equals(currentState) && 
                    !reachable.contains(transition.getToState())) {
                    reachable.add(transition.getToState());
                    queue.add(transition.getToState());
                }
            }
        }
        
        return reachable;
    }
    
    /**
     * Find states that cannot reach any accepting/rejecting state
     */
    private Set<String> findDeadStates(TuringMachine machine) {
        Set<String> deadStates = new HashSet<>();
        
        for (State state : machine.getStates()) {
            if (state.isAccepting() || state.isRejecting()) {
                continue; // Accepting/rejecting states are not dead
            }
            
            // Check if this state can reach any accepting/rejecting state
            Set<String> reachableFromState = findReachableStatesFrom(machine, state.getId());
            boolean canReachHaltingState = reachableFromState.stream()
                .anyMatch(stateId -> {
                    Optional<State> s = machine.getState(stateId);
                    return s.isPresent() && (s.get().isAccepting() || s.get().isRejecting());
                });
            
            if (!canReachHaltingState) {
                deadStates.add(state.getId());
            }
        }
        
        return deadStates;
    }
    
    /**
     * Find states reachable from a given state
     */
    private Set<String> findReachableStatesFrom(TuringMachine machine, String startState) {
        Set<String> reachable = new HashSet<>();
        Queue<String> queue = new LinkedList<>();
        
        queue.add(startState);
        reachable.add(startState);
        
        while (!queue.isEmpty()) {
            String currentState = queue.poll();
            
            for (Transition transition : machine.getTransitions()) {
                if (transition.getFromState().equals(currentState) && 
                    !reachable.contains(transition.getToState())) {
                    reachable.add(transition.getToState());
                    queue.add(transition.getToState());
                }
            }
        }
        
        return reachable;
    }
    
    /**
     * Find groups of equivalent states (simplified version)
     */
    private List<Set<String>> findEquivalentStates(TuringMachine machine) {
        // This is a simplified implementation
        // A full implementation would use the Myhill-Nerode theorem
        List<Set<String>> equivalentGroups = new ArrayList<>();
        
        // Group states by their outgoing transitions
        Map<String, Set<String>> transitionPatterns = new HashMap<>();
        
        for (State state : machine.getStates()) {
            StringBuilder pattern = new StringBuilder();
            for (String symbol : machine.getAlphabet()) {
                Optional<Transition> transition = machine.findTransition(state.getId(), symbol);
                if (transition.isPresent()) {
                    pattern.append(symbol).append("->").append(transition.get().getToState())
                           .append(",").append(transition.get().getWriteSymbol())
                           .append(",").append(transition.get().getDirection()).append(";");
                } else {
                    pattern.append(symbol).append("->NONE;");
                }
            }
            
            String patternStr = pattern.toString();
            transitionPatterns.computeIfAbsent(patternStr, k -> new HashSet<>())
                             .add(state.getId());
        }
        
        // Find groups with more than one state
        for (Set<String> group : transitionPatterns.values()) {
            if (group.size() > 1) {
                equivalentGroups.add(group);
            }
        }
        
        return equivalentGroups;
    }
    
    /**
     * Find missing transitions (state-symbol pairs without transitions)
     */
    private List<String> findMissingTransitions(TuringMachine machine) {
        List<String> missing = new ArrayList<>();
        
        for (State state : machine.getStates()) {
            for (String symbol : machine.getAlphabet()) {
                Optional<Transition> transition = machine.findTransition(state.getId(), symbol);
                if (transition.isEmpty()) {
                    missing.add(state.getId() + " + " + symbol);
                }
            }
        }
        
        return missing;
    }
    
    /**
     * Calculate machine complexity (simplified metric)
     */
    private double calculateComplexity(TuringMachine machine) {
        int states = machine.getStates().size();
        int transitions = machine.getTransitions().size();
        int alphabet = machine.getAlphabet().size();
        
        // Simple complexity metric: states * transitions * log(alphabet)
        return states * transitions * Math.log(Math.max(alphabet, 2));
    }
    
    /**
     * Estimate halting probability (heuristic-based)
     */
    private double estimateHaltingProbability(TuringMachine machine) {
        // This is a simplified heuristic
        // A real implementation might use machine learning
        
        int totalTransitions = machine.getTransitions().size();
        int maxPossibleTransitions = machine.getStates().size() * machine.getAlphabet().size();
        
        double completeness = (double) totalTransitions / maxPossibleTransitions;
        
        // Machines with more complete transition tables are more likely to halt
        // This is a very rough heuristic
        return Math.min(0.9, completeness * 0.8 + 0.1);
    }
    
    /**
     * Result of Turing Machine analysis
     */
    public static class AnalysisResult {
        @JsonProperty("warnings")
        private List<String> warnings;
        
        @JsonProperty("suggestions")
        private List<String> suggestions;
        
        @JsonProperty("metrics")
        private Map<String, Object> metrics;

        public AnalysisResult(List<String> warnings, List<String> suggestions, Map<String, Object> metrics) {
            this.warnings = warnings;
            this.suggestions = suggestions;
            this.metrics = metrics;
        }

        // Getters
        public List<String> getWarnings() { return warnings; }
        public List<String> getSuggestions() { return suggestions; }
        public Map<String, Object> getMetrics() { return metrics; }
    }
}
