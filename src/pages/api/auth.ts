import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { validateLogin, validateRegister } from '../../utils/validators';
import { db } from '../../utils/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    switch (method) {
      case 'POST':
        if (req.url.includes('/login')) {
          const { error } = validateLogin(req.body);
          if (error) return res.status(400).json({ error: error.details[0].message });

          const { email, password } = req.body;
          const user = await db.user.findUnique({ where: { email } });

          if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.status(401).json({ error: 'Invalid email or password' });
          }

          const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
          return res.status(200).json({ token });
        } else if (req.url.includes('/register')) {
          const { error } = validateRegister(req.body);
          if (error) return res.status(400).json({ error: error.details[0].message });

          const { email, password } = req.body;
          const hashedPassword = bcrypt.hashSync(password, 10);
          const newUser = await db.user.create({ data: { email, password: hashedPassword } });

          return res.status(201).json({ id: newUser.id, email: newUser.email });
        }
        break;
      default:
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
