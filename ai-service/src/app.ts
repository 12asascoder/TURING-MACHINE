import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { NLPService } from './services/NLPService';
import { OptimizationService } from './services/OptimizationService';
import { PredictionService } from './services/PredictionService';
import { ProblemSolvingService } from './services/ProblemSolvingService';

/**
 * AI Service Express application
 */
export class AIServiceApp {
  public app: express.Application;
  private nlpService: NLPService;
  private optimizationService: OptimizationService;
  private predictionService: PredictionService;
  private problemSolvingService: ProblemSolvingService;

  constructor() {
    this.app = express();
    this.nlpService = new NLPService();
    this.optimizationService = new OptimizationService();
    this.predictionService = new PredictionService();
    this.problemSolvingService = new ProblemSolvingService();
    
    this.setupMiddleware();
    this.setupRoutes();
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
  }

  /**
   * Setup API routes
   */
  private setupRoutes(): void {
    // Health check
    this.app.get('/health', (_req, res) => {
      res.json({
        status: 'healthy',
        service: 'TuringMind AI Service',
        timestamp: new Date().toISOString(),
        features: [
          '🧠 Natural Language to Machine Design',
          '⚙️ Auto Transition Table Generation', 
          '🎯 Goal-Based Machine Builder',
          '🔄 Convert Between Representations',
          '💬 Step-by-Step Explanation',
          '🧪 Test Case Generator',
          '🧮 Result Validator',
          '🧑‍🏫 Automatic Grading System',
          '🔄 TM-to-Code Conversion',
          '🚫 Error Detection',
          '🧩 State Minimization Suggestions',
          '🔁 Infinite Loop Detection',
          '💡 Practice Problem Generator',
          '📈 Performance Analytics',
          '🧍 Personalized Feedback',
          '🧩 Adaptive Difficulty',
          '🧮 Complexity Estimation',
          '🔍 Ask Why / What If Questions',
          '🧬 Learning from Data',
          '🎯 Problem-to-Solution Generator'
        ]
      });
    });

    // NLP endpoints
    this.app.post('/nlpToMachine', async (req, res, next) => {
      try {
        const result = await this.nlpService.nlpToMachine(req.body);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Optimization endpoints
    this.app.post('/optimize', async (req, res, next) => {
      try {
        const result = await this.optimizationService.optimizeMachine(req.body);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Prediction endpoints
    this.app.post('/predictHalting', async (req, res, next) => {
      try {
        const result = await this.predictionService.predictHalting(req.body);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/suggestTransitions', async (req, res, next) => {
      try {
        const result = await this.predictionService.suggestTransitions(req.body);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Problem solving endpoints
    this.app.post('/solveProblem', async (req, res, next) => {
      try {
        const result = await this.problemSolvingService.solveProblem(req.body);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Advanced AI Features
    this.app.post('/buildMachineStepByStep', async (req, res, next) => {
      try {
        const result = await this.nlpService.buildMachineStepByStep(req.body.goal, req.body.currentStep);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/convertRepresentation', async (req, res, next) => {
      try {
        const result = await this.nlpService.convertRepresentation(req.body.machine, req.body.targetFormat);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/explainExecutionStep', async (req, res, next) => {
      try {
        const result = await this.nlpService.explainExecutionStep(req.body.step, req.body.machine);
        res.json({ explanation: result });
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/generateTestCases', async (req, res, next) => {
      try {
        const result = await this.nlpService.generateTestCases(req.body.machine, req.body.count);
        res.json({ testCases: result });
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/validateResult', async (req, res, next) => {
      try {
        const result = await this.nlpService.validateResult(req.body.machine, req.body.input, req.body.expectedOutput, req.body.actualOutput);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/gradeAssignment', async (req, res, next) => {
      try {
        const result = await this.predictionService.gradeAssignment(req.body.studentMachine, req.body.referenceMachine, req.body.testCases);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/convertToCode', async (req, res, next) => {
      try {
        const result = await this.nlpService.convertToCode(req.body.machine, req.body.language);
        res.json({ code: result });
      } catch (error: any) {
        next(error);
      }
    });

    // Debugging & Validation endpoints
    this.app.post('/detectErrors', async (req, res, next) => {
      try {
        const result = await this.optimizationService.detectErrors(req.body.machine);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/suggestStateMinimization', async (req, res, next) => {
      try {
        const result = await this.optimizationService.suggestStateMinimization(req.body.machine);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/detectInfiniteLoops', async (req, res, next) => {
      try {
        const result = await this.optimizationService.detectInfiniteLoops(req.body.machine);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Education & Assessment endpoints
    this.app.post('/generatePracticeProblems', async (req, res, next) => {
      try {
        const result = await this.predictionService.generatePracticeProblems(req.body.options);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/analyzePerformance', async (req, res, next) => {
      try {
        const result = await this.predictionService.analyzePerformance(req.body.attempts);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/generatePersonalizedFeedback', async (req, res, next) => {
      try {
        const result = await this.predictionService.generatePersonalizedFeedback(req.body.studentId, req.body.attempts);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/adjustDifficulty', async (req, res, next) => {
      try {
        const result = await this.predictionService.adjustDifficulty(req.body.currentDifficulty, req.body.recentPerformance);
        res.json({ difficulty: result });
      } catch (error: any) {
        next(error);
      }
    });

    // Advanced Computational endpoints
    this.app.post('/estimateComplexity', async (req, res, next) => {
      try {
        const result = await this.predictionService.estimateComplexity(req.body.machine);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/answerWhyWhatIf', async (req, res, next) => {
      try {
        const result = await this.predictionService.answerWhyWhatIf(req.body.question, req.body.machine, req.body.context);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    this.app.post('/learnFromData', async (req, res, next) => {
      try {
        const result = await this.optimizationService.learnFromData(req.body.trainingData);
        res.json(result);
      } catch (error: any) {
        next(error);
      }
    });

    // Error handling
    this.app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      console.error('AI Service Error:', err);
      res.status(500).json({
        error: 'Internal server error',
        message: err.message,
        timestamp: new Date().toISOString()
      });
    });
  }

  /**
   * Start the server
   */
  public listen(port: number = 3001): void {
    this.app.listen(port, () => {
      console.log(`🤖 TuringMind AI Service running on port ${port}`);
      console.log(`🧠 NLP to Turing Machine conversion available`);
      console.log(`⚡ Machine optimization available`);
      console.log(`🔮 Halting prediction available`);
      console.log(`💡 Transition suggestions available`);
      console.log(`🔗 Health check: http://localhost:${port}/health`);
    });
  }

  /**
   * Get the Express app instance
   */
  public getApp(): express.Application {
    return this.app;
  }
}
