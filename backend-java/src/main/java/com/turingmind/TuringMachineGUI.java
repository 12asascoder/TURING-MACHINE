package com.turingmind;

import javax.swing.*;
import javax.swing.border.TitledBorder;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.HashMap;

/**
 * GUI Window for Turing Machine Visualization and Execution
 */
public class TuringMachineGUI extends JFrame {
    private TuringMachine machine;
    private Simulator simulator;
    private JTextArea tapeDisplay;
    private JLabel currentStateLabel;
    private JLabel stepCountLabel;
    private JTextField inputField;
    private JComboBox<String> operationComboBox;
    private JTextArea resultArea;
    private JButton executeButton;
    private JButton stepButton;
    private JButton resetButton;
    private JButton autoSolveButton;
    private JTextArea machineInfoArea;
    private JTextArea executionLogArea;
    private JTextArea solutionArea;
    private Timer autoStepTimer;
    private boolean isAutoSolving;
    
    public TuringMachineGUI(TuringMachine machine) {
        this.machine = machine;
        initializeGUI();
        displayMachineInfo();
    }
    
    private void initializeGUI() {
        setTitle("TuringMind - Turing Machine Simulator");
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setSize(1000, 800);
        setLocationRelativeTo(null);
        
        // Main layout
        setLayout(new BorderLayout());
        
        // Top panel - Machine Information
        JPanel topPanel = createMachineInfoPanel();
        add(topPanel, BorderLayout.NORTH);
        
        // Center panel - Input and Execution
        JPanel centerPanel = createExecutionPanel();
        add(centerPanel, BorderLayout.CENTER);
        
        // Bottom panel - Execution Log and Solution
        JPanel bottomPanel = createBottomPanel();
        add(bottomPanel, BorderLayout.SOUTH);
        
        // Initialize simulator
        simulator = new Simulator(machine, "");
    }
    
    private JPanel createMachineInfoPanel() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBorder(new TitledBorder("Machine Configuration"));
        
        machineInfoArea = new JTextArea(8, 50);
        machineInfoArea.setEditable(false);
        machineInfoArea.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 12));
        machineInfoArea.setBackground(Color.WHITE);
        
        JScrollPane scrollPane = new JScrollPane(machineInfoArea);
        panel.add(scrollPane, BorderLayout.CENTER);
        
        return panel;
    }
    
    private JPanel createExecutionPanel() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBorder(new TitledBorder("Turing Machine Execution"));
        
        // Input section
        JPanel inputPanel = new JPanel(new GridBagLayout());
        GridBagConstraints gbc = new GridBagConstraints();
        
        // Operation selection
        gbc.gridx = 0; gbc.gridy = 0; gbc.anchor = GridBagConstraints.WEST;
        inputPanel.add(new JLabel("Operation:"), gbc);
        
        gbc.gridx = 1; gbc.gridy = 0; gbc.fill = GridBagConstraints.HORIZONTAL; gbc.weightx = 1.0;
        operationComboBox = new JComboBox<>(new String[]{
            "Binary Addition (e.g., 101 + 110)",
            "Binary Multiplication (e.g., 101 × 110)", 
            "Binary Subtraction (e.g., 101 - 110)",
            "Palindrome Check (e.g., 10101)",
            "String Reversal (e.g., abc)",
            "Pattern Matching (e.g., find 101 in 110101)",
            "Custom Operation"
        });
        operationComboBox.setFont(new Font(Font.SANS_SERIF, Font.PLAIN, 12));
        inputPanel.add(operationComboBox, gbc);
        
        // Input field
        gbc.gridx = 0; gbc.gridy = 1; gbc.fill = GridBagConstraints.NONE; gbc.weightx = 0;
        inputPanel.add(new JLabel("Input:"), gbc);
        
        gbc.gridx = 1; gbc.gridy = 1; gbc.fill = GridBagConstraints.HORIZONTAL; gbc.weightx = 1.0;
        inputField = new JTextField("101*110", 20);
        inputField.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 14));
        inputPanel.add(inputField, gbc);
        
        // Execute button
        gbc.gridx = 0; gbc.gridy = 2; gbc.gridwidth = 2; gbc.fill = GridBagConstraints.NONE;
        executeButton = new JButton("Execute Operation");
        executeButton.setFont(new Font(Font.SANS_SERIF, Font.BOLD, 14));
        executeButton.setBackground(new Color(76, 175, 80));
        executeButton.setForeground(Color.WHITE);
        executeButton.addActionListener(new ExecuteActionListener());
        inputPanel.add(executeButton, gbc);
        
        // Add listener to update input field based on operation
        operationComboBox.addActionListener(e -> updateInputField());
        
        panel.add(inputPanel, BorderLayout.NORTH);
        
        // Tape visualization
        JPanel tapePanel = createTapePanel();
        panel.add(tapePanel, BorderLayout.CENTER);
        
        // Control buttons
        JPanel controlPanel = createControlPanel();
        panel.add(controlPanel, BorderLayout.SOUTH);
        
        return panel;
    }
    
    private JPanel createTapePanel() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBorder(new TitledBorder("Tape Visualization"));
        
        tapeDisplay = new JTextArea(3, 50);
        tapeDisplay.setEditable(false);
        tapeDisplay.setFont(new Font(Font.MONOSPACED, Font.BOLD, 16));
        tapeDisplay.setBackground(Color.BLACK);
        tapeDisplay.setForeground(Color.GREEN);
        tapeDisplay.setAlignmentX(CENTER_ALIGNMENT);
        
        JScrollPane scrollPane = new JScrollPane(tapeDisplay);
        panel.add(scrollPane, BorderLayout.CENTER);
        
        // Status panel
        JPanel statusPanel = new JPanel(new FlowLayout());
        currentStateLabel = new JLabel("Current State: q0");
        currentStateLabel.setFont(new Font(Font.SANS_SERIF, Font.BOLD, 14));
        stepCountLabel = new JLabel("Step: 0");
        stepCountLabel.setFont(new Font(Font.SANS_SERIF, Font.BOLD, 14));
        
        statusPanel.add(currentStateLabel);
        statusPanel.add(Box.createHorizontalStrut(20));
        statusPanel.add(stepCountLabel);
        
        panel.add(statusPanel, BorderLayout.SOUTH);
        
        return panel;
    }
    
    private JPanel createControlPanel() {
        JPanel panel = new JPanel(new FlowLayout());
        
        stepButton = new JButton("Step Forward");
        stepButton.setEnabled(false);
        stepButton.addActionListener(new StepActionListener());
        
        autoSolveButton = new JButton("Auto Solve");
        autoSolveButton.setEnabled(false);
        autoSolveButton.setBackground(new Color(33, 150, 243));
        autoSolveButton.setForeground(Color.WHITE);
        autoSolveButton.addActionListener(new AutoSolveActionListener());
        
        resetButton = new JButton("Reset");
        resetButton.addActionListener(new ResetActionListener());
        
        panel.add(stepButton);
        panel.add(autoSolveButton);
        panel.add(resetButton);
        
        return panel;
    }
    
    private JPanel createBottomPanel() {
        JPanel panel = new JPanel(new BorderLayout());
        
        // Create tabbed pane for log and solution
        JTabbedPane tabbedPane = new JTabbedPane();
        
        // Execution Log tab
        JPanel logPanel = new JPanel(new BorderLayout());
        logPanel.setBorder(new TitledBorder("Execution Log"));
        
        executionLogArea = new JTextArea(8, 50);
        executionLogArea.setEditable(false);
        executionLogArea.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 11));
        executionLogArea.setBackground(Color.BLACK);
        executionLogArea.setForeground(Color.CYAN);
        
        JScrollPane logScrollPane = new JScrollPane(executionLogArea);
        logPanel.add(logScrollPane, BorderLayout.CENTER);
        
        // Solution tab
        JPanel solutionPanel = new JPanel(new BorderLayout());
        solutionPanel.setBorder(new TitledBorder("Step-by-Step Solution"));
        
        solutionArea = new JTextArea(8, 50);
        solutionArea.setEditable(false);
        solutionArea.setFont(new Font(Font.MONOSPACED, Font.PLAIN, 12));
        solutionArea.setBackground(Color.WHITE);
        solutionArea.setForeground(Color.BLACK);
        
        JScrollPane solutionScrollPane = new JScrollPane(solutionArea);
        solutionPanel.add(solutionScrollPane, BorderLayout.CENTER);
        
        tabbedPane.addTab("Execution Log", logPanel);
        tabbedPane.addTab("Solution", solutionPanel);
        
        panel.add(tabbedPane, BorderLayout.CENTER);
        
        return panel;
    }
    
    private void displayMachineInfo() {
        StringBuilder info = new StringBuilder();
        info.append("TURING MACHINE CONFIGURATION\n");
        info.append("============================\n\n");
        
        info.append("STATES:\n");
        for (State state : machine.getStates()) {
            info.append(String.format("  %s: %s", state.getId(), state.getName()));
            if (state.isInitial()) info.append(" (INITIAL)");
            if (state.isAccepting()) info.append(" (ACCEPTING)");
            if (state.isRejecting()) info.append(" (REJECTING)");
            info.append("\n");
        }
        
        info.append("\nTRANSITIONS:\n");
        for (Transition transition : machine.getTransitions()) {
            info.append(String.format("  δ(%s, %s) = (%s, %s, %s)\n",
                transition.getFromState(),
                transition.getReadSymbol(),
                transition.getToState(),
                transition.getWriteSymbol(),
                transition.getDirection()
            ));
        }
        
        info.append("\nALPHABET: ").append(String.join(", ", machine.getAlphabet()));
        info.append("\nBLANK SYMBOL: ").append(machine.getBlankSymbol());
        info.append("\nINITIAL STATE: ").append(machine.getInitialState());
        
        machineInfoArea.setText(info.toString());
    }
    
    private void updateTapeDisplay() {
        if (simulator != null) {
            Tape tape = simulator.getTape();
            StringBuilder display = new StringBuilder();
            
            // Show tape content
            String tapeContent = tape.getContent();
            display.append(tapeContent);
            
            tapeDisplay.setText(display.toString());
            currentStateLabel.setText("Current State: " + simulator.getCurrentState());
            stepCountLabel.setText("Step: " + simulator.getStepCount());
        }
    }
    
    private void logExecution(String message) {
        executionLogArea.append(message + "\n");
        executionLogArea.setCaretPosition(executionLogArea.getDocument().getLength());
    }
    
    private void updateInputField() {
        String selectedOperation = (String) operationComboBox.getSelectedItem();
        if (selectedOperation != null) {
            switch (selectedOperation) {
                case "Binary Addition (e.g., 101 + 110)":
                    inputField.setText("101+110");
                    break;
                case "Binary Multiplication (e.g., 101 × 110)":
                    inputField.setText("101*110");
                    break;
                case "Binary Subtraction (e.g., 101 - 110)":
                    inputField.setText("101-110");
                    break;
                case "Palindrome Check (e.g., 10101)":
                    inputField.setText("10101");
                    break;
                case "String Reversal (e.g., abc)":
                    inputField.setText("abc");
                    break;
                case "Pattern Matching (e.g., find 101 in 110101)":
                    inputField.setText("101:110101");
                    break;
                case "Custom Operation":
                    inputField.setText("");
                    break;
            }
        }
    }
    
    private class ExecuteActionListener implements ActionListener {
        @Override
        public void actionPerformed(ActionEvent e) {
            try {
                String input = inputField.getText().trim();
                String selectedOperation = (String) operationComboBox.getSelectedItem();
                
                // Validate input
                if (input.isEmpty()) {
                    JOptionPane.showMessageDialog(TuringMachineGUI.this,
                        "Please enter input for the operation",
                        "Invalid Input", JOptionPane.ERROR_MESSAGE);
                    return;
                }
                
                // Initialize simulator with input
                simulator = new Simulator(machine, input);
                
                // Clear previous log
                executionLogArea.setText("");
                
                // Log start
                logExecution("=== STARTING TURING MACHINE EXECUTION ===");
                logExecution("Operation: " + selectedOperation);
                logExecution("Input: " + input);
                logExecution("");
                
                // Enable step button
                stepButton.setEnabled(true);
                autoSolveButton.setEnabled(true);
                
                // Update display
                updateTapeDisplay();
                
            } catch (Exception ex) {
                JOptionPane.showMessageDialog(TuringMachineGUI.this,
                    "Error executing operation: " + ex.getMessage(),
                    "Execution Error", JOptionPane.ERROR_MESSAGE);
            }
        }
    }
    
    private class StepActionListener implements ActionListener {
        @Override
        public void actionPerformed(ActionEvent e) {
            try {
                if (simulator != null && !simulator.isHalted()) {
                    // Execute one step
                    boolean hasNextStep = simulator.stepForward();
                    
                    // Log the step with detailed information
                    logExecution("Step " + simulator.getStepCount() + ": " + 
                               simulator.getLastTransitionDescription());
                    logExecution("  Tape: " + simulator.getTape().getContent());
                    logExecution("  State: " + simulator.getCurrentState());
                    
                    // Update display
                    updateTapeDisplay();
                    
                    // Check if simulation is complete
                    if (!hasNextStep) {
                        stepButton.setEnabled(false);
                        logExecution("");
                        logExecution("=== SIMULATION COMPLETE ===");
                        logExecution("Final State: " + simulator.getCurrentState());
                        logExecution("Total Steps: " + simulator.getStepCount());
                        logExecution("Final Tape: " + simulator.getTape().getContent());
                        
                        // Show result
                        String result = extractResult();
                        if (!result.isEmpty()) {
                            logExecution("OUTPUT RESULT: " + result);
                        }
                        
                        // Show completion dialog
                        JOptionPane.showMessageDialog(TuringMachineGUI.this,
                            "Operation Complete!\nFinal State: " + simulator.getCurrentState() + 
                            "\nTotal Steps: " + simulator.getStepCount() + 
                            (result.isEmpty() ? "" : "\nResult: " + result),
                            "Success", JOptionPane.INFORMATION_MESSAGE);
                    }
                }
            } catch (Exception ex) {
                logExecution("ERROR: " + ex.getMessage());
                stepButton.setEnabled(false);
            }
        }
    }
    
    private class AutoSolveActionListener implements ActionListener {
        @Override
        public void actionPerformed(ActionEvent e) {
            if (isAutoSolving) {
                stopAutoSolving();
            } else {
                startAutoSolving();
            }
        }
    }
    
    private void startAutoSolving() {
        isAutoSolving = true;
        autoSolveButton.setText("Stop Auto Solve");
        autoSolveButton.setBackground(new Color(244, 67, 54));
        
        // Generate step-by-step solution
        generateStepByStepSolution();
        
        // Start auto-stepping timer
        autoStepTimer = new Timer(1000, new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                try {
                    if (simulator != null && !simulator.isHalted()) {
                        boolean hasNextStep = simulator.stepForward();
                        
                        // Log the step with detailed information
                        logExecution("Step " + simulator.getStepCount() + ": " + 
                                   simulator.getLastTransitionDescription());
                        logExecution("  Tape: " + simulator.getTape().getContent());
                        logExecution("  State: " + simulator.getCurrentState());
                        
                        // Update display
                        updateTapeDisplay();
                        
                        // Check if simulation is complete
                        if (!hasNextStep) {
                            stopAutoSolving();
                            logExecution("");
                            logExecution("=== SIMULATION COMPLETE ===");
                            logExecution("Final State: " + simulator.getCurrentState());
                            logExecution("Total Steps: " + simulator.getStepCount());
                            logExecution("Final Tape: " + simulator.getTape().getContent());
                            
                            // Show result
                            String result = extractResult();
                            if (!result.isEmpty()) {
                                logExecution("OUTPUT RESULT: " + result);
                            }
                            
                            // Show final solution
                            showFinalSolution();
                        }
                    } else {
                        stopAutoSolving();
                    }
                } catch (Exception ex) {
                    logExecution("ERROR: " + ex.getMessage());
                    stopAutoSolving();
                }
            }
        });
        
        autoStepTimer.start();
    }
    
    private void stopAutoSolving() {
        isAutoSolving = false;
        autoSolveButton.setText("Auto Solve");
        autoSolveButton.setBackground(new Color(33, 150, 243));
        
        if (autoStepTimer != null) {
            autoStepTimer.stop();
        }
        
        stepButton.setEnabled(false);
    }
    
    private void generateStepByStepSolution() {
        StringBuilder solution = new StringBuilder();
        
        String input = inputField.getText().trim();
        String selectedOperation = (String) operationComboBox.getSelectedItem();
        
        solution.append("TURING MACHINE SOLUTION\n");
        solution.append("======================\n\n");
        
        solution.append("PROBLEM:\n");
        solution.append("--------\n");
        solution.append("Operation: ").append(selectedOperation).append("\n");
        solution.append("Input: ").append(input).append("\n\n");
        
        solution.append("SOLUTION METHOD:\n");
        solution.append("---------------\n");
        solution.append("The Turing Machine will process the input step by step:\n");
        solution.append("1. Read input symbols from the tape\n");
        solution.append("2. Apply transitions based on current state and symbol\n");
        solution.append("3. Write symbols and move head as specified\n");
        solution.append("4. Continue until reaching an accepting or rejecting state\n\n");
        
        solution.append("STEP-BY-STEP EXECUTION:\n");
        solution.append("----------------------\n");
        solution.append("The Turing Machine will execute the following steps:\n");
        solution.append("(See Execution Log tab for detailed steps)\n\n");
        
        solution.append("EXPECTED BEHAVIOR:\n");
        solution.append("-----------------\n");
        solution.append("The machine will process the input and either:\n");
        solution.append("- Accept: Input is valid for the operation\n");
        solution.append("- Reject: Input is invalid or operation fails\n");
        solution.append("- Output: Result will be written to the tape\n");
        
        solutionArea.setText(solution.toString());
    }
    
    private void showFinalSolution() {
        String result = extractResult();
        if (!result.isEmpty()) {
            StringBuilder finalSolution = new StringBuilder();
            finalSolution.append(solutionArea.getText());
            finalSolution.append("\n\nFINAL RESULT:\n");
            finalSolution.append("------------\n");
            finalSolution.append("Turing Machine Result: ").append(result).append("\n");
            finalSolution.append("Final State: ").append(simulator.getCurrentState()).append("\n");
            finalSolution.append("Total Steps: ").append(simulator.getStepCount()).append("\n");
            
            solutionArea.setText(finalSolution.toString());
            
            JOptionPane.showMessageDialog(TuringMachineGUI.this,
                "Operation Complete!\nResult: " + result + "\nFinal State: " + simulator.getCurrentState(),
                "Solution Complete", JOptionPane.INFORMATION_MESSAGE);
        }
    }

    private class ResetActionListener implements ActionListener {
        @Override
        public void actionPerformed(ActionEvent e) {
            // Stop auto-solving if running
            if (isAutoSolving) {
                stopAutoSolving();
            }
            
            // Reset to initial state
            simulator = new Simulator(machine, "");
            stepButton.setEnabled(false);
            autoSolveButton.setEnabled(false);
            executionLogArea.setText("");
            solutionArea.setText("");
            updateTapeDisplay();
        }
    }
    
    
    private String extractResult() {
        // Extract result from the final tape state
        if (simulator != null) {
            Tape tape = simulator.getTape();
            String content = tape.getRawContent();
            
            // Find the result on the tape (simplified extraction)
            StringBuilder result = new StringBuilder();
            boolean foundNonBlank = false;
            
            for (char symbol : content.toCharArray()) {
                String symbolStr = String.valueOf(symbol);
                if (!symbolStr.equals(machine.getBlankSymbol())) {
                    foundNonBlank = true;
                    result.append(symbol);
                } else if (foundNonBlank) {
                    // Stop at first blank after finding non-blank symbols
                    break;
                }
            }
            
            return result.toString();
        }
        return "";
    }
    
    public static void showGUI(TuringMachine machine) {
        SwingUtilities.invokeLater(() -> {
            new TuringMachineGUI(machine).setVisible(true);
        });
    }
}
