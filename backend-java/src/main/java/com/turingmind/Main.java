package com.turingmind;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.*;

/**
 * Main class that runs the Turing Machine backend server
 */
public class Main {
    private static final int PORT = 8080;
    private static final ObjectMapper objectMapper = new ObjectMapper();
    private static final AIAnalyzer aiAnalyzer = new AIAnalyzer();

    public static void main(String[] args) {
        try {
            HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
            
            // CORS headers
            server.createContext("/", new CORSHandler());
            
            // API endpoints
            server.createContext("/simulate", new SimulateHandler());
            server.createContext("/analyze", new AnalyzeHandler());
            server.createContext("/validate", new ValidateHandler());
            server.createContext("/showGUI", new ShowGUIHandler());
            server.createContext("/health", new HealthHandler());
            
            server.setExecutor(null);
            server.start();
            
            System.out.println("TuringMind Java Backend started on port " + PORT);
            System.out.println("Available endpoints:");
            System.out.println("  POST /simulate - Run Turing Machine simulation");
            System.out.println("  POST /analyze - Analyze Turing Machine");
            System.out.println("  POST /validate - Validate Turing Machine");
            System.out.println("  GET /health - Health check");
            
        } catch (IOException e) {
            System.err.println("Failed to start server: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * CORS handler for all requests
     */
    static class CORSHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            // Handle preflight requests
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                setCORSHeaders(exchange);
                exchange.sendResponseHeaders(200, 0);
                exchange.getResponseBody().close();
                return;
            }
            
            // Route to appropriate handler based on path
            String path = exchange.getRequestURI().getPath();
            HttpHandler handler = null;
            
            switch (path) {
                case "/simulate":
                    handler = new SimulateHandler();
                    break;
                case "/analyze":
                    handler = new AnalyzeHandler();
                    break;
                case "/validate":
                    handler = new ValidateHandler();
                    break;
                case "/showGUI":
                    handler = new ShowGUIHandler();
                    break;
                case "/health":
                    handler = new HealthHandler();
                    break;
                default:
                    sendErrorResponse(exchange, 404, "Not Found");
                    return;
            }
            
            handler.handle(exchange);
        }
    }

    /**
     * Handler for Turing Machine simulation
     */
    static class SimulateHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            setCORSHeaders(exchange);
            
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendErrorResponse(exchange, 405, "Method Not Allowed");
                return;
            }
            
            try {
                // Parse request body
                String requestBody = readRequestBody(exchange);
                JsonNode requestJson = objectMapper.readTree(requestBody);
                
                // Extract machine configuration and input
                JsonNode machineJson = requestJson.get("machine");
                JsonNode inputJson = requestJson.get("input");
                JsonNode maxStepsJson = requestJson.get("maxSteps");
                
                if (machineJson == null || inputJson == null) {
                    sendErrorResponse(exchange, 400, "Missing required fields: machine, input");
                    return;
                }
                
                String input = inputJson.asText();
                int maxSteps = maxStepsJson != null ? maxStepsJson.asInt(1000) : 1000;
                
                // Deserialize Turing Machine
                TuringMachine machine = objectMapper.treeToValue(machineJson, TuringMachine.class);
                
                // Validate machine
                List<String> validationErrors = machine.validate();
                if (!validationErrors.isEmpty()) {
                    Map<String, Object> errorResponse = new HashMap<>();
                    errorResponse.put("error", "Validation failed");
                    errorResponse.put("details", validationErrors);
                    sendJsonResponse(exchange, 400, errorResponse);
                    return;
                }
                
                // Run simulation
                Simulator simulator = new Simulator(machine, input);
                SimulationResult result = simulator.run(maxSteps);
                
                // Send response
                sendJsonResponse(exchange, 200, result);
                
            } catch (Exception e) {
                System.err.println("Simulation error: " + e.getMessage());
                e.printStackTrace();
                sendErrorResponse(exchange, 500, "Internal Server Error: " + e.getMessage());
            }
        }
    }

    /**
     * Handler for Turing Machine analysis
     */
    static class AnalyzeHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            setCORSHeaders(exchange);
            
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendErrorResponse(exchange, 405, "Method Not Allowed");
                return;
            }
            
            try {
                // Parse request body
                String requestBody = readRequestBody(exchange);
                JsonNode requestJson = objectMapper.readTree(requestBody);
                
                JsonNode machineJson = requestJson.get("machine");
                if (machineJson == null) {
                    sendErrorResponse(exchange, 400, "Missing required field: machine");
                    return;
                }
                
                // Deserialize Turing Machine
                TuringMachine machine = objectMapper.treeToValue(machineJson, TuringMachine.class);
                
                // Analyze machine
                AIAnalyzer.AnalysisResult result = aiAnalyzer.analyze(machine);
                
                // Send response
                sendJsonResponse(exchange, 200, result);
                
            } catch (Exception e) {
                System.err.println("Analysis error: " + e.getMessage());
                e.printStackTrace();
                sendErrorResponse(exchange, 500, "Internal Server Error: " + e.getMessage());
            }
        }
    }

    /**
     * Handler for Turing Machine validation
     */
    static class ValidateHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            setCORSHeaders(exchange);
            
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendErrorResponse(exchange, 405, "Method Not Allowed");
                return;
            }
            
            try {
                // Parse request body
                String requestBody = readRequestBody(exchange);
                JsonNode requestJson = objectMapper.readTree(requestBody);
                
                JsonNode machineJson = requestJson.get("machine");
                if (machineJson == null) {
                    sendErrorResponse(exchange, 400, "Missing required field: machine");
                    return;
                }
                
                // Deserialize Turing Machine
                TuringMachine machine = objectMapper.treeToValue(machineJson, TuringMachine.class);
                
                // Validate machine
                List<String> validationErrors = machine.validate();
                
                Map<String, Object> response = new HashMap<>();
                response.put("valid", validationErrors.isEmpty());
                response.put("errors", validationErrors);
                
                // Send response
                sendJsonResponse(exchange, 200, response);
                
            } catch (Exception e) {
                System.err.println("Validation error: " + e.getMessage());
                e.printStackTrace();
                sendErrorResponse(exchange, 500, "Internal Server Error: " + e.getMessage());
            }
        }
    }

    /**
     * Handler for showing GUI window
     */
    static class ShowGUIHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            setCORSHeaders(exchange);
            
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendErrorResponse(exchange, 405, "Method Not Allowed");
                return;
            }
            
            try {
                // Parse request body
                String requestBody = readRequestBody(exchange);
                JsonNode requestJson = objectMapper.readTree(requestBody);
                
                JsonNode machineJson = requestJson.get("machine");
                if (machineJson == null) {
                    sendErrorResponse(exchange, 400, "Missing required field: machine");
                    return;
                }
                
                // Deserialize Turing Machine
                TuringMachine machine = objectMapper.treeToValue(machineJson, TuringMachine.class);
                
                // Show GUI window
                TuringMachineGUI.showGUI(machine);
                
                // Send success response
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "GUI window opened successfully");
                
                sendJsonResponse(exchange, 200, response);
                
            } catch (Exception e) {
                System.err.println("GUI error: " + e.getMessage());
                e.printStackTrace();
                sendErrorResponse(exchange, 500, "Internal Server Error: " + e.getMessage());
            }
        }
    }

    /**
     * Handler for health check
     */
    static class HealthHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            setCORSHeaders(exchange);
            
            Map<String, Object> response = new HashMap<>();
            response.put("status", "healthy");
            response.put("service", "TuringMind Java Backend");
            response.put("timestamp", System.currentTimeMillis());
            
            sendJsonResponse(exchange, 200, response);
        }
    }

    /**
     * Utility methods
     */
    private static void setCORSHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type, Authorization");
        exchange.getResponseHeaders().set("Content-Type", "application/json");
    }

    private static String readRequestBody(HttpExchange exchange) throws IOException {
        try (InputStream inputStream = exchange.getRequestBody();
             BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8))) {
            
            StringBuilder body = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                body.append(line);
            }
            return body.toString();
        }
    }

    private static void sendJsonResponse(HttpExchange exchange, int statusCode, Object response) throws IOException {
        String jsonResponse = objectMapper.writeValueAsString(response);
        byte[] responseBytes = jsonResponse.getBytes(StandardCharsets.UTF_8);
        
        exchange.sendResponseHeaders(statusCode, responseBytes.length);
        try (OutputStream outputStream = exchange.getResponseBody()) {
            outputStream.write(responseBytes);
        }
    }

    private static void sendErrorResponse(HttpExchange exchange, int statusCode, String message) throws IOException {
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("error", message);
        sendJsonResponse(exchange, statusCode, errorResponse);
    }
}
