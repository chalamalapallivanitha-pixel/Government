import fs from 'fs';
import path from 'path';
import schemesData from './data/schemes.json';
import scholarshipsData from './data/scholarships.json';
import loansData from './data/loans.json';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  age?: number;
  gender?: string;
  education?: string;
  occupation?: string;
  annual_income?: number;
  state?: string;
  district?: string;
  category?: string;
  disability?: string;
  created_at: string;
}

export interface SchemeRecord {
  id: string;
  scheme_name: string;
  description: string;
  category: string;
  eligibility: string;
  income_limit: number;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  department?: string;
  funding_type?: string;
}

export interface ScholarshipRecord {
  id: string;
  scholarship_name: string;
  description: string;
  eligibility: string;
  income_limit: number;
  education: string;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  deadline?: string;
}

export interface LoanRecord {
  id: string;
  loan_name: string;
  description: string;
  eligibility: string;
  income_limit: number;
  occupation: string;
  state: string;
  benefits: string;
  required_documents: string[];
  application_url: string;
  interest_rate?: string;
  max_amount?: string;
}

export interface ApplicationRecord {
  id: string;
  user_id: string;
  item_id: string;
  type: 'scheme' | 'scholarship' | 'loan';
  title: string;
  category: string;
  status: 'Submitted' | 'Under Review' | 'Verified' | 'Approved' | 'Rejected';
  applied_at: string;
  tracking_code: string;
  notes?: string;
}

interface DBStructure {
  users: UserRecord[];
  schemes: SchemeRecord[];
  scholarships: ScholarshipRecord[];
  loans: LoanRecord[];
  applications: ApplicationRecord[];
}

const DB_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DB_DIR, 'navasetu_db.json');

class DatabaseEngine {
  private db: DBStructure = {
    users: [],
    schemes: [],
    scholarships: [],
    loans: [],
    applications: []
  };

  constructor() {
    this.initializeDB();
  }

  private initializeDB() {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.db = JSON.parse(raw);
      } catch (e) {
        console.error('Failed to load DB, resetting', e);
        this.resetDefaults();
      }
    } else {
      this.resetDefaults();
    }

    // Ensure initial official datasets exist
    if (!this.db.schemes || this.db.schemes.length === 0) {
      this.db.schemes = schemesData as SchemeRecord[];
    }
    if (!this.db.scholarships || this.db.scholarships.length === 0) {
      this.db.scholarships = scholarshipsData as ScholarshipRecord[];
    }
    if (!this.db.loans || this.db.loans.length === 0) {
      this.db.loans = loansData as LoanRecord[];
    }

    this.save();
  }

  private resetDefaults() {
    this.db = {
      users: [],
      schemes: schemesData as SchemeRecord[],
      scholarships: scholarshipsData as ScholarshipRecord[],
      loans: loansData as LoanRecord[],
      applications: []
    };
    this.save();
  }

  public save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.db, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving DB:', e);
    }
  }

  // Users
  public getUsers(): UserRecord[] {
    return this.db.users;
  }

  public findUserByEmail(email: string): UserRecord | undefined {
    return this.db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public findUserById(id: string): UserRecord | undefined {
    return this.db.users.find(u => u.id === id);
  }

  public createUser(user: UserRecord): UserRecord {
    this.db.users.push(user);
    this.save();
    return user;
  }

  public updateUserProfile(userId: string, profileData: Partial<UserRecord>): UserRecord | undefined {
    const idx = this.db.users.findIndex(u => u.id === userId);
    if (idx === -1) return undefined;

    this.db.users[idx] = {
      ...this.db.users[idx],
      ...profileData
    };
    this.save();
    return this.db.users[idx];
  }

  // Schemes
  public getSchemes(): SchemeRecord[] {
    return this.db.schemes;
  }

  public getSchemeById(id: string): SchemeRecord | undefined {
    return this.db.schemes.find(s => s.id === id);
  }

  public addScheme(scheme: SchemeRecord): SchemeRecord {
    this.db.schemes.push(scheme);
    this.save();
    return scheme;
  }

  public updateScheme(id: string, scheme: Partial<SchemeRecord>): SchemeRecord | undefined {
    const idx = this.db.schemes.findIndex(s => s.id === id);
    if (idx === -1) return undefined;
    this.db.schemes[idx] = { ...this.db.schemes[idx], ...scheme };
    this.save();
    return this.db.schemes[idx];
  }

  public deleteScheme(id: string): boolean {
    const initialLen = this.db.schemes.length;
    this.db.schemes = this.db.schemes.filter(s => s.id !== id);
    const deleted = this.db.schemes.length < initialLen;
    if (deleted) this.save();
    return deleted;
  }

  // Scholarships
  public getScholarships(): ScholarshipRecord[] {
    return this.db.scholarships;
  }

  public getScholarshipById(id: string): ScholarshipRecord | undefined {
    return this.db.scholarships.find(s => s.id === id);
  }

  public addScholarship(scholarship: ScholarshipRecord): ScholarshipRecord {
    this.db.scholarships.push(scholarship);
    this.save();
    return scholarship;
  }

  public updateScholarship(id: string, scholarship: Partial<ScholarshipRecord>): ScholarshipRecord | undefined {
    const idx = this.db.scholarships.findIndex(s => s.id === id);
    if (idx === -1) return undefined;
    this.db.scholarships[idx] = { ...this.db.scholarships[idx], ...scholarship };
    this.save();
    return this.db.scholarships[idx];
  }

  public deleteScholarship(id: string): boolean {
    const initialLen = this.db.scholarships.length;
    this.db.scholarships = this.db.scholarships.filter(s => s.id !== id);
    const deleted = this.db.scholarships.length < initialLen;
    if (deleted) this.save();
    return deleted;
  }

  // Loans
  public getLoans(): LoanRecord[] {
    return this.db.loans;
  }

  public getLoanById(id: string): LoanRecord | undefined {
    return this.db.loans.find(l => l.id === id);
  }

  public addLoan(loan: LoanRecord): LoanRecord {
    this.db.loans.push(loan);
    this.save();
    return loan;
  }

  public updateLoan(id: string, loan: Partial<LoanRecord>): LoanRecord | undefined {
    const idx = this.db.loans.findIndex(l => l.id === id);
    if (idx === -1) return undefined;
    this.db.loans[idx] = { ...this.db.loans[idx], ...loan };
    this.save();
    return this.db.loans[idx];
  }

  public deleteLoan(id: string): boolean {
    const initialLen = this.db.loans.length;
    this.db.loans = this.db.loans.filter(l => l.id !== id);
    const deleted = this.db.loans.length < initialLen;
    if (deleted) this.save();
    return deleted;
  }

  // Applications
  public getApplications(userId?: string): ApplicationRecord[] {
    if (userId) {
      return this.db.applications.filter(a => a.user_id === userId);
    }
    return this.db.applications;
  }

  public createApplication(app: ApplicationRecord): ApplicationRecord {
    this.db.applications.push(app);
    this.save();
    return app;
  }
}

export const dbEngine = new DatabaseEngine();
