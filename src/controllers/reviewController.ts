import { Request, Response } from 'express';
import { getAllReviews, createReview } from '../services/reviewService';
import logger from '../utils/logger';

export const getReviews = async (req: Request, res: Response): Promise<Response> => {
  try {
    const reviews = await getAllReviews();
    return res.status(200).json(reviews);
  } catch (error) {
    logger.error('Error retrieving reviews:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createReviewController = async (req: Request, res: Response): Promise<Response> => {
  try {
    const review = await createReview(req.body);
    return res.status(201).json(review);
  } catch (error) {
    logger.error('Error creating review:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};