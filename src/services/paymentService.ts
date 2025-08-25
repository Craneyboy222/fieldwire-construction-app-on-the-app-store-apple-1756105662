import Stripe from 'stripe';
import { Request, Response, NextFunction } from 'express';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });

export class PaymentService {
  async createCharge(req: Request, res: Response, next: NextFunction) {
    try {
      const { amount, currency, source } = req.body;
      const charge = await stripe.charges.create({
        amount,
        currency,
        source
      });
      res.json(charge);
    } catch (error) {
      next(error);
    }
  }
}