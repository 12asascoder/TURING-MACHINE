import { io, Socket } from 'socket.io-client';
import {
  SimulationRequest,
  SimulationStepMessage,
  SimulationCompleteMessage,
  ErrorMessage,
  StatusMessage,
  WebSocketMessage
} from '../types';

/**
 * WebSocket service for real-time simulation
 */
export class WebSocketService {
  private socket: Socket | null = null;
  private baseUrl: string;
  private listeners: Map<string, Function[]> = new Map();

  constructor(baseUrl: string = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:5001') {
    this.baseUrl = baseUrl;
  }

  /**
   * Connect to the WebSocket server
   */
  connect(): void {
    if (this.socket?.connected) {
      console.log('WebSocket already connected');
      return;
    }

    this.socket = io(this.baseUrl, {
      transports: ['websocket'],
      timeout: 20000,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected:', this.socket?.id);
      this.emit('connected');
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      this.emit('disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.emit('error', { message: 'Connection failed', error });
    });

    // Simulation events
    this.socket.on('simulation_step', (data: SimulationStepMessage['data']) => {
      console.log('Received simulation step:', data.stepNumber);
      this.emit('simulation_step', data);
    });

    this.socket.on('simulation_complete', (data: SimulationCompleteMessage['data']) => {
      console.log('Simulation completed:', data.totalSteps, 'steps');
      this.emit('simulation_complete', data);
    });

    this.socket.on('simulation_error', (data: ErrorMessage['data']) => {
      console.error('Simulation error:', data.message);
      this.emit('simulation_error', data);
    });

    this.socket.on('status', (data: StatusMessage['data']) => {
      console.log('Status update:', data.message);
      this.emit('status', data);
    });
  }

  /**
   * Disconnect from the WebSocket server
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Check if connected
   */
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  /**
   * Start a simulation
   */
  startSimulation(request: SimulationRequest): void {
    if (!this.socket?.connected) {
      throw new Error('WebSocket not connected');
    }

    console.log('Starting simulation via WebSocket');
    this.socket.emit('start_simulation', request);
  }

  /**
   * Add event listener
   */
  on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  /**
   * Remove event listener
   */
  off(event: string, callback: Function): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * Emit event to listeners
   */
  private emit(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event listener for ${event}:`, error);
        }
      });
    }
  }

  /**
   * Get connection status
   */
  getConnectionStatus(): {
    connected: boolean;
    id?: string;
    url: string;
  } {
    return {
      connected: this.isConnected(),
      id: this.socket?.id,
      url: this.baseUrl
    };
  }
}

// Create a singleton instance
export const wsService = new WebSocketService();
