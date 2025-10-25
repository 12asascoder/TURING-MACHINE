import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  SimulationRequest, 
  SimulationResult, 
  AnalysisRequest, 
  AnalysisResult,
  ValidationRequest,
  ValidationResult
} from '../types';

/**
 * Service for communicating with the Java backend
 */
export class JavaBackendService {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(baseUrl: string = process.env['JAVA_BACKEND_URL'] || 'http://localhost:8080') {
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
        console.log(`[Java Backend] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[Java Backend] Request error:', error.message);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        console.log(`[Java Backend] ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error('[Java Backend] Response error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Check if the Java backend is healthy
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('Java backend health check failed:', error);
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
      throw new Error(`Failed to communicate with Java backend: ${error.message}`);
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
      throw new Error(`Failed to communicate with Java backend: ${error.message}`);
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
      throw new Error(`Failed to communicate with Java backend: ${error.message}`);
    }
  }

  /**
   * Show GUI for Turing Machine
   */
  async showGUI(request: any): Promise<any> {
    try {
      const response: AxiosResponse<any> = await this.client.post('/showGUI', request);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.error) {
        throw new Error(`GUI failed: ${error.response.data.error}`);
      }
      throw new Error(`Failed to communicate with Java backend: ${error.message}`);
    }
  }

  /**
   * Get the base URL for this service
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}
