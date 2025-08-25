import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';

// Initialize database connection
const pool = new Pool();

// User service
class UserService {
  private jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';

  // Register a new user
  public async register(req: Request, res: Response, next: NextFunction) {
    await body('email').isEmail().run(req);
    await body('password').isLength({ min: 6 }).run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (email, password) VALUES ($1, $2) RETURNING id',
        [email, hashedPassword]
      );

      const userId = result.rows[0].id;

      const token = jwt.sign({ userId }, this.jwtSecret, { expiresIn: '1h' });

      res.status(201).json({ token });
    } catch (error) {
      next(error);
    }
  }

  // User login
  public async login(req: Request, res: Response, next: NextFunction) {
    await body('email').isEmail().run(req);
    await body('password').exists().run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const result = await pool.query('SELECT id, password FROM Users WHERE email = $1', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const { id, password: hashedPassword } = result.rows[0];

      const isMatch = await bcrypt.compare(password, hashedPassword);

      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: id }, this.jwtSecret, { expiresIn: '1h' });

      res.json({ token });
    } catch (error) {
      next(error);
    }
  }

  // Middleware to authenticate users
  public authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, this.jwtSecret, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Invalid token' });
      }

      req.user = decoded;
      next();
    });
  }
}

export default new UserService();
