import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';

export class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find();
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, role } = req.body;
      const userRepository = getRepository(User);
      const user = await userRepository.findOne(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await userRepository.save(user);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }
}