import AWS from 'aws-sdk';
import { Logger } from '../utils/logger';

const s3 = new AWS.S3();

export class FileService {
  async uploadFile(bucket: string, key: string, body: Buffer) {
    const params = {
      Bucket: bucket,
      Key: key,
      Body: body,
    };

    try {
      const data = await s3.upload(params).promise();
      return data;
    } catch (error) {
      Logger.error('Error uploading file', error);
      throw error;
    }
  }
}