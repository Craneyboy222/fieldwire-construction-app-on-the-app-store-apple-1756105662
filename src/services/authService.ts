import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { promisify } from 'util';
import { User } from '../models/User';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config';
import { AppError } from '../utils/AppError';
import { logger } from '../utils/logger';

const signToken = (id: string) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
};

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    const decoded: any = await promisify(jwt.verify)(token, JWT_SECRET);

    const freshUser = await User.findById(decoded.id);
    if (!freshUser) {
      return next(new AppError('The user belonging to this token does no longer exist.', 401));
    }

    req.user = freshUser;
    next();
  } catch (err) {
    logger.error('Authentication error:', err);
    return next(new AppError('Error validating token.', 401));
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide email and password!', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
      return next(new AppError('Incorrect email or password', 401));
    }

    const token = signToken(user.id);

    res.status(200).json({
      status: 'success',
      token
    });
  } catch (err) {
    logger.error('Login error:', err);
    return next(new AppError('Error during login.', 500));
  }
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;

    const newUser = await User.create({
      email,
      password,
      name
    });

    const token = signToken(newUser.id);

    res.status(201).json({
      status: 'success',
      token
    });
  } catch (err) {
    logger.error('Registration error:', err);
    return next(new AppError('Error during registration.', 500));
  }
};