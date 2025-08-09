import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost/enterprise_field_app';
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME || 'enterprise-field-app';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';