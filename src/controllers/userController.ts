import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { validate } from 'class-validator';

export class UserController {
  async getUser(req: Request, res: Response) {
    try {
      const userRepository = getRepository(User);
      const user = await userRepository.findOne(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createUser(req: Request, res: Response) {
    try {
      const userRepository = getRepository(User);
      const user = new User();
      Object.assign(user, req.body);

      const errors = await validate(user);
      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      await userRepository.save(user);
      res.status(201).json(user);
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const userRepository = getRepository(User);
      const user = await userRepository.findOne(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      await userRepository.remove(user);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}