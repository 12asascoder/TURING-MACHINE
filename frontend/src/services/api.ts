import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  SimulationRequest,
  SimulationResult,
  AnalysisRequest,
  AnalysisResult,
  ValidationRequest,
  ValidationResult,
  NLPMachineRequest,
  NLPMachineResponse,
  OptimizationRequest,
  OptimizationResponse,
  HaltingPredictionRequest,
  HaltingPredictionResponse,
  TransitionSuggestionRequest,
  TransitionSuggestionResponse,
  ProblemSolvingRequest,
  ProblemSolvingResponse
} from '../types';

/**
 * API service for communicating with the backend
 */
export class APIService {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(baseUrl: string = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001') {
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request/response interceptors for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[API] Request error:', error.message);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        console.log(`[API] ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error('[API] Response error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Check if the API is healthy
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('API health check failed:', error);
      return false;
    }
  }

  /**
   * Run a Turing Machine simulation
   */
  async simulate(request: SimulationRequest): Promise<SimulationResult> {
    try {
      const response: AxiosResponse<SimulationResult> = await this.client.post('/simulate', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Simulation failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Analyze a Turing Machine
   */
  async analyze(request: AnalysisRequest): Promise<AnalysisResult> {
    try {
      const response: AxiosResponse<AnalysisResult> = await this.client.post('/analyze', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Analysis failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Validate a Turing Machine
   */
  async validate(request: ValidationRequest): Promise<ValidationResult> {
    try {
      const response: AxiosResponse<ValidationResult> = await this.client.post('/validate', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Validation failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Convert natural language to Turing Machine
   */
  async nlpToMachine(request: NLPMachineRequest): Promise<NLPMachineResponse> {
    try {
      const response: AxiosResponse<NLPMachineResponse> = await this.client.post('/nlpToMachine', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`NLP conversion failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Optimize a Turing Machine
   */
  async optimize(request: OptimizationRequest): Promise<OptimizationResponse> {
    try {
      const response: AxiosResponse<OptimizationResponse> = await this.client.post('/optimize', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Optimization failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Predict halting probability
   */
  async predictHalting(request: HaltingPredictionRequest): Promise<HaltingPredictionResponse> {
    try {
      const response: AxiosResponse<HaltingPredictionResponse> = await this.client.post('/predictHalting', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Halting prediction failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Suggest transitions
   */
  async suggestTransitions(request: TransitionSuggestionRequest): Promise<TransitionSuggestionResponse> {
    try {
      const response: AxiosResponse<TransitionSuggestionResponse> = await this.client.post('/suggestTransitions', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Transition suggestion failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Solve problem by generating Turing Machine
   */
  async solveProblem(request: ProblemSolvingRequest): Promise<ProblemSolvingResponse> {
    try {
      const response: AxiosResponse<ProblemSolvingResponse> = await this.client.post('/solveProblem', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Problem solving failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with API: ${error.message}`);
    }
  }

  /**
   * Show GUI window for Turing Machine
   */
  async showGUI(machine: any): Promise<void> {
    try {
      console.log('🖥️ Opening GUI for machine:', machine);
      const response = await this.client.post('/showGUI', { machine });
      console.log('✅ GUI opened:', response.data);
    } catch (error: any) {
      console.error('❌ Failed to open GUI:', error);
      if (error.response?.data?.error) {
        throw new Error(`GUI failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to open GUI: ${error.message}`);
    }
  }

  /**
   * Get the base URL for this service
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}

// Create a singleton instance
export const apiService = new APIService();
