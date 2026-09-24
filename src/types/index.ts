export interface UserProfile {
  id?: string;
  userId?: string;
  name: string;
  email: string;
  age?: number | string;
  gender?: string;
  education?: string;
  occupation?: string;
  annualIncome?: number | string;
  annual_income?: number | string; // backend snake_case alias
  state?: string;
  district?: string;
  category?: string;
  disability?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  profile?: UserProfile;
}

export interface GovernmentScheme {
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

export interface Scholarship {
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

export interface LoanScheme {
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

export interface ApplicationItem {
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

export interface RecommendationResult {
  matchScore: number;
  eligibleSchemes: (GovernmentScheme & { matchScore: number; matchReasons: string[] })[];
  eligibleScholarships: (Scholarship & { matchScore: number; matchReasons: string[] })[];
  eligibleLoans: (LoanScheme & { matchScore: number; matchReasons: string[] })[];
  summary: {
    totalEligible: number;
    highestMatchCategory: string;
    profileCompletion: number;
  };
}
