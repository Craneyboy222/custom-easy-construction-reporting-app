import AWS from 'aws-sdk';
import { logger } from './logger';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer): Promise<string> => {
  try {
    const result = await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
    logger.info(`File uploaded to S3: ${result.Location}`);
    return result.Location;
  } catch (error) {
    logger.error(`Error uploading file to S3: ${error.message}`);
    throw error;
  }
};

export const deleteFile = async (bucket: string, key: string): Promise<void> => {
  try {
    await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
    logger.info(`File deleted from S3: ${key}`);
  } catch (error) {
    logger.error(`Error deleting file from S3: ${error.message}`);
    throw error;
  }
};