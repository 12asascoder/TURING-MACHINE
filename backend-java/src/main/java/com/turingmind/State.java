package com.turingmind;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Objects;

/**
 * Represents a state in a Turing Machine
 */
public class State {
    @JsonProperty("id")
    private String id;
    
    @JsonProperty("name")
    private String name;
    
    @JsonProperty("isAccepting")
    private boolean isAccepting;
    
    @JsonProperty("isRejecting")
    private boolean isRejecting;
    
    @JsonProperty("isInitial")
    private boolean isInitial;

    // Default constructor for JSON deserialization
    public State() {}

    public State(String id, String name, boolean isAccepting, boolean isRejecting, boolean isInitial) {
        this.id = id;
        this.name = name;
        this.isAccepting = isAccepting;
        this.isRejecting = isRejecting;
        this.isInitial = isInitial;
    }

    // Getters and setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public boolean isAccepting() { return isAccepting; }
    public void setAccepting(boolean accepting) { isAccepting = accepting; }

    public boolean isRejecting() { return isRejecting; }
    public void setRejecting(boolean rejecting) { isRejecting = rejecting; }

    public boolean isInitial() { return isInitial; }
    public void setInitial(boolean initial) { isInitial = initial; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        State state = (State) o;
        return Objects.equals(id, state.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    @Override
    public String toString() {
        return String.format("State{id='%s', name='%s', accepting=%s, rejecting=%s, initial=%s}", 
                           id, name, isAccepting, isRejecting, isInitial);
    }
}
