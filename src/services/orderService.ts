import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { verifyJwt } from '../utils/auth';
import { Order, OrderStatus } from '../types/orderTypes';
import { validateOrderRequest } from '../validators/orderValidator';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Order Service Class
 */
class OrderService {
  /**
   * Create a new order
   * @param req Express Request
   * @param res Express Response
   * @param next Express NextFunction
   */
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateOrderRequest(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message });
      }

      const userId = verifyJwt(req.headers.authorization);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const { projectId, items, totalAmount } = req.body;
      const orderId = await pool.query(
        'INSERT INTO Orders (user_id, project_id, items, total_amount, status, created_at) VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING id',
        [userId, projectId, JSON.stringify(items), totalAmount, OrderStatus.PENDING]
      );

      return res.status(201).json({ orderId });
    } catch (err) {
      console.error('Error creating order:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Get orders by user
   * @param req Express Request
   * @param res Express Response
   * @param next Express NextFunction
   */
  async getOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = verifyJwt(req.headers.authorization);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const result = await pool.query('SELECT * FROM Orders WHERE user_id = $1', [userId]);
      return res.status(200).json(result.rows);
    } catch (err) {
      console.error('Error fetching orders:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Update order status
   * @param req Express Request
   * @param res Express Response
   * @param next Express NextFunction
   */
  async updateOrderStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = verifyJwt(req.headers.authorization);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const { orderId } = req.params;
      const { status } = req.body;

      if (!Object.values(OrderStatus).includes(status)) {
        return res.status(400).json({ message: 'Invalid order status' });
      }

      const result = await pool.query(
        'UPDATE Orders SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
        [status, orderId, userId]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      return res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error('Error updating order status:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new OrderService();
