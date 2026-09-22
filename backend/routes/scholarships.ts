import { Router, Request, Response } from 'express';
import { dbEngine, ScholarshipRecord } from '../database';

const router = Router();

// GET /api/scholarships
router.get('/', (req: Request, res: Response) => {
  try {
    let scholarships = dbEngine.getScholarships();
    const { education, search } = req.query;

    if (education && typeof education === 'string' && education !== 'All') {
      scholarships = scholarships.filter(s => s.education.toLowerCase().includes(education.toLowerCase()));
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      scholarships = scholarships.filter(s =>
        s.scholarship_name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.eligibility.toLowerCase().includes(q)
      );
    }

    return res.json({ scholarships });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch scholarships' });
  }
});

// GET /api/scholarships/:id
router.get('/:id', (req: Request, res: Response) => {
  try {
    const scholarship = dbEngine.getScholarshipById(req.params.id);
    if (!scholarship) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }
    return res.json({ scholarship });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Error fetching scholarship' });
  }
});

// ADMIN ROUTES
router.post('/', (req: Request, res: Response) => {
  try {
    const newItem: ScholarshipRecord = {
      id: `scholarship-${Date.now()}`,
      ...req.body
    };
    dbEngine.addScholarship(newItem);
    return res.status(201).json({ message: 'Scholarship added', scholarship: newItem });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/:id', (req: Request, res: Response) => {
  try {
    const updated = dbEngine.updateScholarship(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Scholarship not found' });
    return res.json({ message: 'Scholarship updated', scholarship: updated });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  try {
    const ok = dbEngine.deleteScholarship(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Scholarship not found' });
    return res.json({ message: 'Scholarship deleted' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
