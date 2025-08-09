import { Request, Response } from 'express';
import { getAllProducts, createProduct } from '../services/productService';
import logger from '../utils/logger';

export const getProducts = async (req: Request, res: Response): Promise<Response> => {
  try {
    const products = await getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    logger.error('Error retrieving products:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createProductController = async (req: Request, res: Response): Promise<Response> => {
  try {
    const product = await createProduct(req.body);
    return res.status(201).json(product);
  } catch (error) {
    logger.error('Error creating product:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};