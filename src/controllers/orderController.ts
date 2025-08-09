import { Request, Response } from 'express';
import { getAllOrders, createOrder } from '../services/orderService';
import logger from '../utils/logger';

export const getOrders = async (req: Request, res: Response): Promise<Response> => {
  try {
    const orders = await getAllOrders();
    return res.status(200).json(orders);
  } catch (error) {
    logger.error('Error retrieving orders:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createOrderController = async (req: Request, res: Response): Promise<Response> => {
  try {
    const order = await createOrder(req.body);
    return res.status(201).json(order);
  } catch (error) {
    logger.error('Error creating order:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};