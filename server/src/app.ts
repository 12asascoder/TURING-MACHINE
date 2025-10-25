import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { TuringController } from './controllers/TuringController';
import { validateRequest, errorHandler } from './middleware/validation';
import { schemas } from './middleware/validation';

/**
 * Express application setup
 */
export class App {
  public app: express.Application;
  public server: any;
  public io: SocketIOServer;
  private turingController: TuringController;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new SocketIOServer(this.server, {
      cors: {
        origin: process.env['CORS_ORIGIN'] || "http://localhost:3000",
        methods: ["GET", "POST"]
      }
    });
    this.turingController = new TuringController();
    
    this.setupMiddleware();
    this.setupRoutes();
    this.setupWebSocket();
    this.setupErrorHandling();
  }

  /**
   * Setup middleware
   */
  private setupMiddleware(): void {
    // Security middleware
    this.app.use(helmet());
    
    // CORS middleware
    this.app.use(cors({
      origin: process.env['CORS_ORIGIN'] || "http://localhost:3000",
      credentials: true
    }));

    // Logging middleware
    this.app.use(morgan('combined'));

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Request ID middleware
    this.app.use((req, _res, next) => {
      req.headers['x-request-id'] = req.headers['x-request-id'] || 
        Math.random().toString(36).substr(2, 9);
      next();
    });
  }

  /**
   * Setup API routes
   */
  private setupRoutes(): void {
    // Health check
    this.app.get('/health', this.turingController.healthCheck);

    // Turing Machine operations
    this.app.post('/simulate', 
      validateRequest(schemas.simulation),
      this.turingController.simulate
    );

    this.app.post('/analyze',
      validateRequest(schemas.analysis),
      this.turingController.analyze
    );

    this.app.post('/validate',
      validateRequest(schemas.validation),
      this.turingController.validate
    );

    // AI operations
    this.app.post('/nlpToMachine',
      validateRequest(schemas.nlpMachine),
      this.turingController.nlpToMachine
    );

    this.app.post('/optimize',
      validateRequest(schemas.optimization),
      this.turingController.optimize
    );

    this.app.post('/predictHalting',
      validateRequest(schemas.haltingPrediction),
      this.turingController.predictHalting
    );

    this.app.post('/suggestTransitions',
      validateRequest(schemas.transitionSuggestion),
      this.turingController.suggestTransitions
    );

    this.app.post('/solveProblem',
      this.turingController.solveProblem
    );

    this.app.post('/showGUI',
      this.turingController.showGUI
    );

    // Catch-all route for undefined endpoints
    this.app.use('*', (req, res) => {
      res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.originalUrl} not found`,
        availableEndpoints: [
          'GET /health',
          'POST /simulate',
          'POST /analyze',
          'POST /validate',
          'POST /nlpToMachine',
          'POST /optimize',
          'POST /predictHalting',
          'POST /suggestTransitions',
          'POST /solveProblem',
          'POST /showGUI'
        ]
      });
    });
  }

  /**
   * Setup WebSocket for real-time simulation
   */
  private setupWebSocket(): void {
    this.io.on('connection', (socket) => {
      console.log(`Client connected: ${socket.id}`);

      // Handle simulation requests
      socket.on('start_simulation', async (data) => {
        try {
          console.log(`Starting simulation for client: ${socket.id}`);
          
          // Validate the request
          const { error, value } = schemas.simulation.validate(data);
          if (error) {
            socket.emit('simulation_error', {
              message: 'Invalid simulation request',
              details: error.details
            });
            return;
          }

          // Start simulation
          const request = value as any;
          
          try {
            const result = await this.turingController.simulateInternal(request);
            
            // Send each step
            for (const step of result.steps) {
              socket.emit('simulation_step', step);
              // Add small delay for visualization
              await new Promise(resolve => setTimeout(resolve, 100));
            }

            // Send completion
            socket.emit('simulation_complete', result);
          } catch (error: any) {
            socket.emit('simulation_error', {
              message: error.message || 'Simulation failed'
            });
          }
          
        } catch (error: any) {
          console.error(`Simulation error for client ${socket.id}:`, error);
          socket.emit('simulation_error', {
            message: error.message || 'Simulation failed'
          });
        }
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
      });

      // Handle errors
      socket.on('error', (error) => {
        console.error(`Socket error for client ${socket.id}:`, error);
      });
    });
  }

  /**
   * Setup error handling
   */
  private setupErrorHandling(): void {
    this.app.use(errorHandler);
  }

  /**
   * Start the server
   */
  public listen(port: number = 5000): void {
    this.server.listen(port, () => {
      console.log(`🚀 TuringMind Server running on port ${port}`);
      console.log(`📡 WebSocket server ready for real-time simulation`);
      console.log(`🔗 Health check: http://localhost:${port}/health`);
    });
  }

  /**
   * Get the Express app instance
   */
  public getApp(): express.Application {
    return this.app;
  }

  /**
   * Get the HTTP server instance
   */
  public getServer(): any {
    return this.server;
  }

  /**
   * Get the Socket.IO instance
   */
  public getIO(): SocketIOServer {
    return this.io;
  }
}
