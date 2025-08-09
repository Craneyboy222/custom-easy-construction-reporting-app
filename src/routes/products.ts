import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { UserRole, authenticateJWT, authorizeRoles } from '../middleware/auth';
import { Product } from '../models/Product';
import { logger } from '../middleware/logger';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route: GET /api/products - Retrieve all products
router.get('/', authenticateJWT, authorizeRoles(UserRole.Admin, UserRole.Manager), async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    logger.error('Error retrieving products', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: POST /api/products - Create a new product
router.post('/', 
  authenticateJWT, 
  authorizeRoles(UserRole.Admin), 
  body('name').isString().notEmpty(), 
  body('description').isString().optional(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      const newProduct = await Product.create({
        name,
        description
      });
      res.status(201).json(newProduct);
    } catch (error) {
      logger.error('Error creating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route: GET /api/products/:id - Retrieve a product by ID
router.get('/:id', 
  authenticateJWT, 
  authorizeRoles(UserRole.Admin, UserRole.Manager), 
  param('id').isInt(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const product = await Product.findByPk(productId);
      if (product) {
        res.json(product);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      logger.error('Error retrieving product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route: PUT /api/products/:id - Update a product by ID
router.put('/:id', 
  authenticateJWT, 
  authorizeRoles(UserRole.Admin), 
  param('id').isInt(), 
  body('name').isString().optional(), 
  body('description').isString().optional(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const { name, description } = req.body;
      const product = await Product.findByPk(productId);
      if (product) {
        await product.update({ name, description });
        res.json(product);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      logger.error('Error updating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Route: DELETE /api/products/:id - Delete a product by ID
router.delete('/:id', 
  authenticateJWT, 
  authorizeRoles(UserRole.Admin), 
  param('id').isInt(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const productId = parseInt(req.params.id, 10);
      const product = await Product.findByPk(productId);
      if (product) {
        await product.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      logger.error('Error deleting product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
