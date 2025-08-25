import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../utils/db';
import { authenticateToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;
    const userId = await authenticateToken(req);

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    switch (method) {
      case 'GET':
        const users = await db.user.findMany();
        return res.status(200).json(users);
      default:
        res.setHeader('Allow', ['GET']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
