import { Request, Response } from 'express';
import { JavaBackendService } from '../services/JavaBackendService';
import { AIService } from '../services/AIService';
import { asyncHandler } from '../middleware/validation';
import {
  SimulationRequest,
  SimulationResult,
  AnalysisRequest,
  ValidationRequest,
  NLPMachineRequest,
  OptimizationRequest,
  HaltingPredictionRequest,
  TransitionSuggestionRequest,
  ProblemSolvingRequest
} from '../types';

/**
 * Controller for Turing Machine operations
 */
export class TuringController {
  private javaBackend: JavaBackendService;
  private aiService: AIService;

  constructor() {
    this.javaBackend = new JavaBackendService();
    this.aiService = new AIService();
  }

  /**
   * Health check endpoint
   */
  healthCheck = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
    const javaHealthy = await this.javaBackend.healthCheck();
    const aiHealthy = await this.aiService.healthCheck();

    res.json({
      status: 'healthy',
      services: {
        javaBackend: {
          status: javaHealthy ? 'healthy' : 'unhealthy',
          url: this.javaBackend.getBaseUrl()
        },
        aiService: {
          status: aiHealthy ? 'healthy' : 'unhealthy',
          url: this.aiService.getBaseUrl()
        }
      },
      timestamp: new Date().toISOString()
    });
  });

  /**
   * Simulate a Turing Machine (internal method)
   */
  async simulateInternal(request: SimulationRequest): Promise<SimulationResult> {
    return await this.javaBackend.simulate(request);
  }

  /**
   * Simulate a Turing Machine
   */
  simulate = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: SimulationRequest = req.body;
    
    try {
      const result = await this.javaBackend.simulate(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Simulation failed',
        message: error.message
      });
    }
  });

  /**
   * Analyze a Turing Machine
   */
  analyze = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: AnalysisRequest = req.body;
    
    try {
      const result = await this.javaBackend.analyze(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Analysis failed',
        message: error.message
      });
    }
  });

  /**
   * Validate a Turing Machine
   */
  validate = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: ValidationRequest = req.body;
    
    try {
      const result = await this.javaBackend.validate(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Validation failed',
        message: error.message
      });
    }
  });

  /**
   * Convert natural language to Turing Machine
   */
  nlpToMachine = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: NLPMachineRequest = req.body;
    
    try {
      const result = await this.aiService.nlpToMachine(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'NLP conversion failed',
        message: error.message
      });
    }
  });

  /**
   * Optimize a Turing Machine
   */
  optimize = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: OptimizationRequest = req.body;
    
    try {
      const result = await this.aiService.optimizeMachine(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Optimization failed',
        message: error.message
      });
    }
  });

  /**
   * Predict halting probability
   */
  predictHalting = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: HaltingPredictionRequest = req.body;
    
    try {
      const result = await this.aiService.predictHalting(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Halting prediction failed',
        message: error.message
      });
    }
  });

  /**
   * Suggest transitions
   */
  suggestTransitions = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: TransitionSuggestionRequest = req.body;
    
    try {
      const result = await this.aiService.suggestTransitions(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Transition suggestion failed',
        message: error.message
      });
    }
  });

  /**
   * Solve problem by generating Turing Machine
   */
  solveProblem = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const request: ProblemSolvingRequest = req.body;
    
    try {
      const result = await this.aiService.solveProblem(request);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'Problem solving failed',
        message: error.message
      });
    }
  });

  /**
   * Show GUI for Turing Machine
   */
  showGUI = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.javaBackend.showGUI(req.body);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({
        error: 'GUI failed',
        message: error.message
      });
    }
  });
}
