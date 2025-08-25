import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, checkAdmin } from '../middleware/auth';
import { getProducts, createProduct, getProductById, updateProduct, deleteProduct } from '../controllers/productController';
import { Product } from '../models/Product';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation error handling middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /products - Retrieve all products
router.get('/', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// POST /products - Create a new product
router.post('/', [
  verifyToken,
  checkAdmin,
  body('name').isString().notEmpty(),
  body('price').isFloat({ gt: 0 }),
  body('description').isString().optional(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productData: Product = req.body;
    const newProduct = await createProduct(productData);
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

// GET /products/:id - Retrieve a product by ID
router.get('/:id', [
  verifyToken,
  param('id').isUUID(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productId = req.params.id;
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// PUT /products/:id - Update a product by ID
router.put('/:id', [
  verifyToken,
  checkAdmin,
  param('id').isUUID(),
  body('name').isString().optional(),
  body('price').isFloat({ gt: 0 }).optional(),
  body('description').isString().optional(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productId = req.params.id;
    const productData: Partial<Product> = req.body;
    const updatedProduct = await updateProduct(productId, productData);
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

// DELETE /products/:id - Delete a product by ID
router.delete('/:id', [
  verifyToken,
  checkAdmin,
  param('id').isUUID(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const productId = req.params.id;
    const success = await deleteProduct(productId);
    if (!success) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Use error handling middleware
router.use(errorHandler);

export default router;
