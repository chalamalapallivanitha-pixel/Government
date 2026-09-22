import { Router, Response } from 'express';
import { dbEngine } from '../database';
import { authMiddleware, AuthenticatedRequest } from '../utils/authMiddleware';
import { RecommendationEngine } from '../services/recommendationService';

const router = Router();

// GET /api/recommendations
router.get('/', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = dbEngine.findUserById(req.userId!);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const recommendations = RecommendationEngine.evaluateUserEligibility(user);
    return res.json({ recommendations });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to compute recommendations' });
  }
});

export default router;
