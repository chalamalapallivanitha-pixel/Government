import { Router, Request, Response } from 'express';
import { dbEngine, SchemeRecord } from '../database';

const router = Router();

// GET /api/schemes
router.get('/', (req: Request, res: Response) => {
  try {
    let schemes = dbEngine.getSchemes();
    const { category, state, search } = req.query;

    if (category && typeof category === 'string' && category !== 'All') {
      schemes = schemes.filter(s => s.category.toLowerCase() === category.toLowerCase());
    }

    if (state && typeof state === 'string' && state !== 'All') {
      schemes = schemes.filter(s => s.state.toLowerCase() === 'all india' || s.state.toLowerCase() === state.toLowerCase());
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      schemes = schemes.filter(s =>
        s.scheme_name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    }

    return res.json({ schemes });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch schemes' });
  }
});

// GET /api/schemes/:id
router.get('/:id', (req: Request, res: Response) => {
  try {
    const scheme = dbEngine.getSchemeById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ error: 'Government scheme not found' });
    }
    return res.json({ scheme });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Error fetching scheme details' });
  }
});

// ADMIN ROUTES (Section 8: Admin support)
router.post('/', (req: Request, res: Response) => {
  try {
    const newScheme: SchemeRecord = {
      id: `scheme-${Date.now()}`,
      ...req.body
    };
    dbEngine.addScheme(newScheme);
    return res.status(201).json({ message: 'Scheme added successfully', scheme: newScheme });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/:id', (req: Request, res: Response) => {
  try {
    const updated = dbEngine.updateScheme(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Scheme not found' });
    return res.json({ message: 'Scheme updated successfully', scheme: updated });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  try {
    const ok = dbEngine.deleteScheme(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Scheme not found' });
    return res.json({ message: 'Scheme deleted successfully' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
