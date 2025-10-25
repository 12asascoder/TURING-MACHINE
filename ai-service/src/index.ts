import dotenv from 'dotenv';
import { AIServiceApp } from './app';

// Load environment variables
dotenv.config();

// Create and start the AI service
const app = new AIServiceApp();
const port = parseInt(process.env['PORT'] || '3001', 10);

// Start the server
app.listen(port);

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
