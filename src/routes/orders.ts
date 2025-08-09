/* Order management routes */

import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middlewares/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/order';

const router = express.Router();

// Middleware for logging
router.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Validation middleware
const validateOrder = [
  body('productId').isInt({ gt: 0 }).withMessage('Product ID must be a positive integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  body('userId').isInt({ gt: 0 }).withMessage('User ID must be a positive integer')
];

// GET /api/orders - Retrieve all orders
router.get('/', authenticateToken, authorizeRole(['admin', 'manager']), async (req: Request, res: Response) => {
  try {
    const orders = await Order.findAll();
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/orders - Create a new order
router.post('/', authenticateToken, authorizeRole(['admin', 'manager']), validateOrder, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newOrder = await createOrder(req.body);
    res.status(201).json(newOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/orders/:id - Retrieve a specific order
router.get('/:id', authenticateToken, authorizeRole(['admin', 'manager', 'user']), param('id').isInt(), async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const order = await getOrder(parseInt(req.params.id));
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/orders/:id - Update an existing order
router.put('/:id', authenticateToken, authorizeRole(['admin', 'manager']), param('id').isInt(), validateOrder, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const updatedOrder = await updateOrder(parseInt(req.params.id), req.body);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', authenticateToken, authorizeRole(['admin', 'manager']), param('id').isInt(), async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const result = await deleteOrder(parseInt(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.sendStatus(204);
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
