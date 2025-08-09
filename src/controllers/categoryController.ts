import { Request, Response } from 'express';
import { getAllCategories, createCategory } from '../services/categoryService';
import logger from '../utils/logger';

export const getCategories = async (req: Request, res: Response): Promise<Response> => {
  try {
    const categories = await getAllCategories();
    return res.status(200).json(categories);
  } catch (error) {
    logger.error('Error retrieving categories:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createCategoryController = async (req: Request, res: Response): Promise<Response> => {
  try {
    const category = await createCategory(req.body);
    return res.status(201).json(category);
  } catch (error) {
    logger.error('Error creating category:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};