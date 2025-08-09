/* Configuration */

// Load environment variables and provide application configuration
export const config = {
  apiUrl: process.env.API_URL || 'https://api.example.com',
  awsS3Bucket: process.env.AWS_S3_BUCKET || 'my-app-bucket',
  jwtSecret: process.env.JWT_SECRET || 'default-secret',
  logLevel: process.env.LOG_LEVEL || 'info'
};

// Function to validate configuration
export function validateConfig(): void {
  if (!process.env.JWT_SECRET) {
    console.warn('Warning: Using default JWT secret, set JWT_SECRET in your environment variables for production.');
  }
}
