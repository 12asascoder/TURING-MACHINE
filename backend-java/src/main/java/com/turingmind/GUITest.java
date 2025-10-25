package com.turingmind;

import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.HashSet;

/**
 * Simple test to verify GUI functionality
 */
public class GUITest {
    public static void main(String[] args) {
        try {
            // Create a simple Turing Machine for testing
            TuringMachine machine = createTestMachine();
            
            // Show GUI
            System.out.println("Opening GUI window...");
            TuringMachineGUI.showGUI(machine);
            
            System.out.println("GUI window should be open now!");
            
        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    private static TuringMachine createTestMachine() {
        // Create states
        State q0 = new State("q0", "Start", true, false, false);
        State q1 = new State("q1", "Process", false, false, false);
        State q2 = new State("q2", "Accept", false, true, false);
        
        List<State> states = Arrays.asList(q0, q1, q2);
        
        // Create transitions
        Transition t1 = new Transition("q0", "0", "q1", "0", Transition.Direction.RIGHT);
        Transition t2 = new Transition("q0", "1", "q1", "1", Transition.Direction.RIGHT);
        Transition t3 = new Transition("q1", "0", "q2", "0", Transition.Direction.STAY);
        Transition t4 = new Transition("q1", "1", "q2", "1", Transition.Direction.STAY);
        
        List<Transition> transitions = Arrays.asList(t1, t2, t3, t4);
        
        // Create alphabet
        Set<String> alphabet = new HashSet<>(Arrays.asList("0", "1"));
        
        return new TuringMachine(states, transitions, alphabet, "_", "q0");
    }
}
