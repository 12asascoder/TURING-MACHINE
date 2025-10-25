package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Objects;

/**
 * Represents a transition in a Turing Machine
 */
public class Transition {
    @JsonProperty("fromState")
    private String fromState;
    
    @JsonProperty("readSymbol")
    private String readSymbol;
    
    @JsonProperty("toState")
    private String toState;
    
    @JsonProperty("writeSymbol")
    private String writeSymbol;
    
    @JsonProperty("direction")
    private Direction direction;

    // Default constructor for JSON deserialization
    public Transition() {}

    public Transition(String fromState, String readSymbol, String toState, 
                     String writeSymbol, Direction direction) {
        this.fromState = fromState;
        this.readSymbol = readSymbol;
        this.toState = toState;
        this.writeSymbol = writeSymbol;
        this.direction = direction;
    }

    // Getters and setters
    public String getFromState() { return fromState; }
    public void setFromState(String fromState) { this.fromState = fromState; }

    public String getReadSymbol() { return readSymbol; }
    public void setReadSymbol(String readSymbol) { this.readSymbol = readSymbol; }

    public String getToState() { return toState; }
    public void setToState(String toState) { this.toState = toState; }

    public String getWriteSymbol() { return writeSymbol; }
    public void setWriteSymbol(String writeSymbol) { this.writeSymbol = writeSymbol; }

    public Direction getDirection() { return direction; }
    public void setDirection(Direction direction) { this.direction = direction; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Transition that = (Transition) o;
        return Objects.equals(fromState, that.fromState) &&
               Objects.equals(readSymbol, that.readSymbol);
    }

    @Override
    public int hashCode() {
        return Objects.hash(fromState, readSymbol);
    }

    @Override
    public String toString() {
        return String.format("Transition{from='%s', read='%s', to='%s', write='%s', dir=%s}", 
                           fromState, readSymbol, toState, writeSymbol, direction);
    }

    /**
     * Enum for tape head movement directions
     */
    public enum Direction {
        @JsonProperty("L")
        LEFT("L"),
        @JsonProperty("R")
        RIGHT("R"),
        @JsonProperty("S")
        STAY("S");

        private final String symbol;

        Direction(String symbol) {
            this.symbol = symbol;
        }

        public String getSymbol() {
            return symbol;
        }

        @Override
        public String toString() {
            return symbol;
        }
    }
}
