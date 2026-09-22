import { Router, Request, Response } from 'express';
import { dbEngine, LoanRecord } from '../database';

const router = Router();

// GET /api/loans
router.get('/', (req: Request, res: Response) => {
  try {
    let loans = dbEngine.getLoans();
    const { occupation, search } = req.query;

    if (occupation && typeof occupation === 'string' && occupation !== 'All') {
      loans = loans.filter(l => l.occupation.toLowerCase().includes(occupation.toLowerCase()));
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      loans = loans.filter(l =>
        l.loan_name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.eligibility.toLowerCase().includes(q)
      );
    }

    return res.json({ loans });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch loans' });
  }
});

// GET /api/loans/:id
router.get('/:id', (req: Request, res: Response) => {
  try {
    const loan = dbEngine.getLoanById(req.params.id);
    if (!loan) {
      return res.status(404).json({ error: 'Loan scheme not found' });
    }
    return res.json({ loan });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Error fetching loan' });
  }
});

// ADMIN ROUTES
router.post('/', (req: Request, res: Response) => {
  try {
    const newItem: LoanRecord = {
      id: `loan-${Date.now()}`,
      ...req.body
    };
    dbEngine.addLoan(newItem);
    return res.status(201).json({ message: 'Loan scheme added', loan: newItem });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/:id', (req: Request, res: Response) => {
  try {
    const updated = dbEngine.updateLoan(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Loan scheme not found' });
    return res.json({ message: 'Loan scheme updated', loan: updated });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  try {
    const ok = dbEngine.deleteLoan(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Loan scheme not found' });
    return res.json({ message: 'Loan scheme deleted' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
