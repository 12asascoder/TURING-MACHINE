import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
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
 * Service for communicating with the AI microservice
 */
export class AIService {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(baseUrl: string = process.env['AI_SERVICE_URL'] || 'http://localhost:3001') {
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
        console.log(`[AI Service] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[AI Service] Request error:', error.message);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        console.log(`[AI Service] ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error('[AI Service] Response error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Check if the AI service is healthy
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('AI service health check failed:', error);
      return false;
    }
  }

  /**
   * Convert natural language description to Turing Machine configuration
   */
  async nlpToMachine(request: NLPMachineRequest): Promise<NLPMachineResponse> {
    try {
      const response: AxiosResponse<NLPMachineResponse> = await this.client.post('/nlpToMachine', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`NLP conversion failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with AI service: ${error.message}`);
    }
  }

  /**
   * Optimize a Turing Machine
   */
  async optimizeMachine(request: OptimizationRequest): Promise<OptimizationResponse> {
    try {
      const response: AxiosResponse<OptimizationResponse> = await this.client.post('/optimize', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Optimization failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with AI service: ${error.message}`);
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
      throw new Error(`Failed to communicate with AI service: ${error.message}`);
    }
  }

  /**
   * Suggest transitions for a state-symbol pair
   */
  async suggestTransitions(request: TransitionSuggestionRequest): Promise<TransitionSuggestionResponse> {
    try {
      const response: AxiosResponse<TransitionSuggestionResponse> = await this.client.post('/suggestTransitions', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`Transition suggestion failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with AI service: ${error.message}`);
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
      throw new Error(`Failed to communicate with AI service: ${error.message}`);
    }
  }

  /**
   * Get the base URL for this service
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}
