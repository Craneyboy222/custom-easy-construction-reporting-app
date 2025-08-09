import { Request, Response, NextFunction } from 'express';
import { Order } from '../models/Order';
import { validateOrderRequest, validateOrderId } from '../validators/orderValidator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { logError } from '../utils/logger';
import { CustomError } from '../utils/customError';
import { OrderSchema } from '../schemas/orderSchema';

class OrderService {
  public async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      validateOrderRequest(req.body);

      const newOrder = new Order(req.body);
      await newOrder.save();

      res.status(201).json({ message: 'Order created successfully', order: newOrder });
    } catch (error) {
      logError(error);
      next(new CustomError('Failed to create order', 500));
    }
  }

  public async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = validateOrderId(req.params.id);
      const order = await Order.findById(orderId);

      if (!order) {
        throw new CustomError('Order not found', 404);
      }

      res.status(200).json({ order });
    } catch (error) {
      logError(error);
      next(error);
    }
  }

  public async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = validateOrderId(req.params.id);
      validateOrderRequest(req.body);

      const updatedOrder = await Order.findByIdAndUpdate(orderId, req.body, { new: true });

      if (!updatedOrder) {
        throw new CustomError('Order not found', 404);
      }

      res.status(200).json({ message: 'Order updated successfully', order: updatedOrder });
    } catch (error) {
      logError(error);
      next(error);
    }
  }

  public async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = validateOrderId(req.params.id);

      const deletedOrder = await Order.findByIdAndDelete(orderId);

      if (!deletedOrder) {
        throw new CustomError('Order not found', 404);
      }

      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (error) {
      logError(error);
      next(error);
    }
  }
}

export const orderService = new OrderService();

// Express route handlers
export const orderRoutes = (app: any) => {
  app.post('/api/orders', authenticateUser, authorizeRole(['admin', 'manager']), orderService.createOrder);
  app.get('/api/orders/:id', authenticateUser, orderService.getOrder);
  app.put('/api/orders/:id', authenticateUser, authorizeRole(['admin', 'manager']), orderService.updateOrder);
  app.delete('/api/orders/:id', authenticateUser, authorizeRole(['admin']), orderService.deleteOrder);
};