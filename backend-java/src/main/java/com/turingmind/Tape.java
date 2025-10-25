package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.*;

/**
 * Represents the tape of a Turing Machine
 */
public class Tape {
    @JsonProperty("cells")
    private List<String> cells;
    
    @JsonProperty("headPosition")
    private int headPosition;
    
    @JsonProperty("blankSymbol")
    private String blankSymbol;

    // Default constructor for JSON deserialization
    public Tape() {
        this.cells = new ArrayList<>();
        this.headPosition = 0;
        this.blankSymbol = "_";
    }

    public Tape(String input, String blankSymbol) {
        this.blankSymbol = blankSymbol != null ? blankSymbol : "_";
        this.cells = new ArrayList<>();
        
        // Initialize tape with input
        if (input != null && !input.isEmpty()) {
            for (char c : input.toCharArray()) {
                this.cells.add(String.valueOf(c));
            }
        }
        
        this.headPosition = 0;
    }

    /**
     * Read the symbol at the current head position
     */
    public String read() {
        ensurePositionExists();
        return cells.get(headPosition);
    }

    /**
     * Write a symbol at the current head position
     */
    public void write(String symbol) {
        ensurePositionExists();
        cells.set(headPosition, symbol);
    }

    /**
     * Move the head in the specified direction
     */
    public void move(Transition.Direction direction) {
        switch (direction) {
            case LEFT:
                headPosition--;
                break;
            case RIGHT:
                headPosition++;
                break;
            case STAY:
                // No movement
                break;
        }
        ensurePositionExists();
    }

    /**
     * Ensure the head position exists on the tape, extending if necessary
     */
    private void ensurePositionExists() {
        while (headPosition < 0) {
            cells.add(0, blankSymbol);
            headPosition++;
        }
        while (headPosition >= cells.size()) {
            cells.add(blankSymbol);
        }
    }

    /**
     * Get the tape content as a string
     */
    public String getContent() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < cells.size(); i++) {
            if (i == headPosition) {
                sb.append("[").append(cells.get(i)).append("]");
            } else {
                sb.append(cells.get(i));
            }
        }
        return sb.toString();
    }

    /**
     * Get tape content without head position markers
     */
    public String getRawContent() {
        return String.join("", cells);
    }

    /**
     * Get a snapshot of the tape state for visualization
     */
    public TapeSnapshot getSnapshot() {
        return new TapeSnapshot(new ArrayList<>(cells), headPosition);
    }

    // Getters and setters
    public List<String> getCells() { return cells; }
    public void setCells(List<String> cells) { this.cells = cells; }

    public int getHeadPosition() { return headPosition; }
    public void setHeadPosition(int headPosition) { this.headPosition = headPosition; }

    public String getBlankSymbol() { return blankSymbol; }
    public void setBlankSymbol(String blankSymbol) { this.blankSymbol = blankSymbol; }

    /**
     * Immutable snapshot of tape state
     */
    public static class TapeSnapshot {
        @JsonProperty("cells")
        private final List<String> cells;
        
        @JsonProperty("headPosition")
        private final int headPosition;

        public TapeSnapshot(List<String> cells, int headPosition) {
            this.cells = Collections.unmodifiableList(new ArrayList<>(cells));
            this.headPosition = headPosition;
        }

        public List<String> getCells() { return cells; }
        public int getHeadPosition() { return headPosition; }

        @Override
        public String toString() {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < cells.size(); i++) {
                if (i == headPosition) {
                    sb.append("[").append(cells.get(i)).append("]");
                } else {
                    sb.append(cells.get(i));
                }
            }
            return sb.toString();
        }
    }
}
