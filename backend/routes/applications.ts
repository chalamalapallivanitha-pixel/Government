import { Router, Response } from 'express';
import { dbEngine, ApplicationRecord } from '../database';
import { authMiddleware, AuthenticatedRequest } from '../utils/authMiddleware';

const router = Router();

// GET /api/applications
router.get('/', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const applications = dbEngine.getApplications(req.userId!);
    return res.json({ applications });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch applications' });
  }
});

// POST /api/applications
router.post('/', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { item_id, type, title, category, notes } = req.body;

    if (!item_id || !title || !type) {
      return res.status(400).json({ error: 'Item ID, title, and type are required' });
    }

    // Check if user already applied
    const userApps = dbEngine.getApplications(req.userId!);
    const existing = userApps.find(a => a.item_id === item_id);
    if (existing) {
      return res.status(400).json({ error: 'You have already submitted an application for this scheme.', application: existing });
    }

    const trackingCode = `NV-${Math.floor(100000 + Math.random() * 900000)}`;

    const newApp: ApplicationRecord = {
      id: `app_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      user_id: req.userId!,
      item_id,
      type: type as 'scheme' | 'scholarship' | 'loan',
      title,
      category: category || 'Government Scheme',
      status: 'Submitted',
      applied_at: new Date().toISOString(),
      tracking_code: trackingCode,
      notes: notes || 'Direct digital application initiated via NavaSetu portal'
    };

    dbEngine.createApplication(newApp);

    return res.status(201).json({
      message: 'Application submitted successfully',
      application: newApp
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to submit application' });
  }
});

export default router;
