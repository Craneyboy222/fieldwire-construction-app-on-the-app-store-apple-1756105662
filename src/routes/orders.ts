import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/authMiddleware';
import { Order } from '../models/Order'; // Assuming an Order model is defined in models/Order
import { ErrorHandler, handleError } from '../middleware/errorHandler';

const router = express.Router();

// Middleware for validating request bodies
const validateOrder = [
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  body('status').isIn(['pending', 'shipped', 'delivered', 'cancelled']).withMessage('Invalid status'),
];

// Error handling middleware
router.use((err: ErrorHandler, req: Request, res: Response, next: NextFunction) => {
  handleError(err, res);
});

// Create a new order
router.post('/', verifyToken, validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { productId, quantity, status } = req.body;
    const userId = req.user.id; // Assuming user ID is available in the token

    const newOrder = await Order.create({
      productId,
      quantity,
      status,
      userId
    });

    res.status(201).json(newOrder);
  } catch (error) {
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Get an order by ID
router.get('/:id', verifyToken, param('id').isInt().withMessage('Order ID must be an integer'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderId = parseInt(req.params.id);
    const order = await Order.findByPk(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Update an order by ID
router.put('/:id', verifyToken, [
  param('id').isInt().withMessage('Order ID must be an integer'),
  ...validateOrder
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderId = parseInt(req.params.id);
    const { productId, quantity, status } = req.body;

    const order = await Order.findByPk(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.productId = productId;
    order.quantity = quantity;
    order.status = status;

    await order.save();

    res.json(order);
  } catch (error) {
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Delete an order by ID
router.delete('/:id', verifyToken, param('id').isInt().withMessage('Order ID must be an integer'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderId = parseInt(req.params.id);
    const order = await Order.findByPk(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await order.destroy();

    res.status(204).send();
  } catch (error) {
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

export default router;
