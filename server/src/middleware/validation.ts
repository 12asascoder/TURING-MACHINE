import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { 
  SimulationRequest, 
  AnalysisRequest, 
  ValidationRequest,
  NLPMachineRequest,
  OptimizationRequest,
  HaltingPredictionRequest,
  TransitionSuggestionRequest
} from '../types';

/**
 * Validation schemas for request bodies
 */
export const schemas = {
  simulation: Joi.object<SimulationRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required(),
    input: Joi.string().required(),
    maxSteps: Joi.number().integer().min(1).max(10000).optional()
  }),

  analysis: Joi.object<AnalysisRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required()
  }),

  validation: Joi.object<ValidationRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required()
  }),

  nlpMachine: Joi.object<NLPMachineRequest>({
    description: Joi.string().min(10).max(1000).required(),
    alphabet: Joi.array().items(Joi.string()).optional()
  }),

  optimization: Joi.object<OptimizationRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required(),
    optimizationType: Joi.string().valid('minimize_states', 'minimize_transitions', 'general').required()
  }),

  haltingPrediction: Joi.object<HaltingPredictionRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required(),
    input: Joi.string().required()
  }),

  transitionSuggestion: Joi.object<TransitionSuggestionRequest>({
    machine: Joi.object({
      states: Joi.array().items(
        Joi.object({
          id: Joi.string().required(),
          name: Joi.string().required(),
          isAccepting: Joi.boolean().required(),
          isRejecting: Joi.boolean().required(),
          isInitial: Joi.boolean().required()
        })
      ).required(),
      transitions: Joi.array().items(
        Joi.object({
          fromState: Joi.string().required(),
          readSymbol: Joi.string().required(),
          toState: Joi.string().required(),
          writeSymbol: Joi.string().required(),
          direction: Joi.string().valid('L', 'R', 'S').required()
        })
      ).required(),
      alphabet: Joi.array().items(Joi.string()).required(),
      blankSymbol: Joi.string().required(),
      initialState: Joi.string().required()
    }).required(),
    stateId: Joi.string().required(),
    symbol: Joi.string().required()
  })
};

/**
 * Middleware factory for request validation
 */
export function validateRequest(schema: Joi.ObjectSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      res.status(400).json({
        error: 'Validation failed',
        details: errorDetails
      });
      return;
    }

    req.body = value;
    next();
  };
}

/**
 * Error handling middleware
 */
export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  console.error('Error:', err);

  // Default error response
  let statusCode = 500;
  let message = 'Internal server error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid data format';
  } else if (err.message.includes('timeout')) {
    statusCode = 504;
    message = 'Request timeout';
  } else if (err.message.includes('ECONNREFUSED')) {
    statusCode = 503;
    message = 'Service unavailable';
  }

  res.status(statusCode).json({
    error: message,
    message: err.message,
    timestamp: new Date().toISOString(),
    path: req.path
  });
}

/**
 * Async error wrapper
 */
export function asyncHandler(fn: Function) {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
