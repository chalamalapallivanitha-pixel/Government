import { Router, Response } from 'express';
import { dbEngine } from '../database';
import { authMiddleware, AuthenticatedRequest } from '../utils/authMiddleware';

const router = Router();

// GET /api/profile
router.get('/', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = dbEngine.findUserById(req.userId!);
    if (!user) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    const { password_hash, ...profile } = user;
    return res.json({ profile });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch profile' });
  }
});

// POST /api/profile & PUT /api/profile
const saveProfileHandler = (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      name,
      age,
      gender,
      education,
      occupation,
      annual_income,
      state,
      district,
      category,
      disability
    } = req.body;

    const updatedUser = dbEngine.updateUserProfile(req.userId!, {
      name,
      age: age ? Number(age) : undefined,
      gender,
      education,
      occupation,
      annual_income: annual_income !== undefined && annual_income !== '' ? Number(annual_income) : undefined,
      state,
      district,
      category,
      disability
    });

    if (!updatedUser) {
      return res.status(404).json({ error: 'User profile update failed' });
    }

    const { password_hash, ...profile } = updatedUser;
    return res.json({
      message: 'Profile updated successfully',
      profile
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to save profile' });
  }
};

router.post('/', authMiddleware, saveProfileHandler);
router.put('/', authMiddleware, saveProfileHandler);

export default router;
