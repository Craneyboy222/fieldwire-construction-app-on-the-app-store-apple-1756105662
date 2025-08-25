import { NextApiRequest, NextApiResponse } from 'next';
import { authenticateToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;
    const userId = await authenticateToken(req);

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!await isAdmin(userId)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    switch (method) {
      case 'GET':
        // Implement admin-specific retrieval logic
        return res.status(200).json({ message: 'Admin data retrieved' });
      default:
        res.setHeader('Allow', ['GET']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
