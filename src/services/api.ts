import { UserProfile, GovernmentScheme, Scholarship, LoanScheme, ApplicationItem, RecommendationResult } from '../types';

const getAuthHeaders = () => {
  const token = localStorage.getItem('navasetu_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  async register(name: string, email: string, password: string) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },

  async login(email: string, password: string) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
  },

  // Profile
  async getProfile(): Promise<{ profile: UserProfile }> {
    const res = await fetch('/api/profile', {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch profile');
    return data;
  },

  async saveProfile(profileData: Partial<UserProfile>): Promise<{ profile: UserProfile; message: string }> {
    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save profile');
    return data;
  },

  // Schemes
  async getSchemes(params?: { category?: string; state?: string; search?: string }): Promise<{ schemes: GovernmentScheme[] }> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`/api/schemes?${query}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch schemes');
    return data;
  },

  async getSchemeById(id: string): Promise<{ scheme: GovernmentScheme }> {
    const res = await fetch(`/api/schemes/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch scheme details');
    return data;
  },

  // Scholarships
  async getScholarships(params?: { education?: string; search?: string }): Promise<{ scholarships: Scholarship[] }> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`/api/scholarships?${query}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch scholarships');
    return data;
  },

  async getScholarshipById(id: string): Promise<{ scholarship: Scholarship }> {
    const res = await fetch(`/api/scholarships/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch scholarship');
    return data;
  },

  // Loans
  async getLoans(params?: { occupation?: string; search?: string }): Promise<{ loans: LoanScheme[] }> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`/api/loans?${query}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch loans');
    return data;
  },

  async getLoanById(id: string): Promise<{ loan: LoanScheme }> {
    const res = await fetch(`/api/loans/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch loan details');
    return data;
  },

  // Recommendations
  async getRecommendations(): Promise<{ recommendations: RecommendationResult }> {
    const res = await fetch('/api/recommendations', {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch recommendations');
    return data;
  },

  // Applications
  async getApplications(): Promise<{ applications: ApplicationItem[] }> {
    const res = await fetch('/api/applications', {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch applications');
    return data;
  },

  async submitApplication(payload: { item_id: string; type: 'scheme' | 'scholarship' | 'loan'; title: string; category?: string; notes?: string }) {
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Application submission failed');
    return data;
  },

  // Chatbot
  async queryChatbot(message: string, contextProfile?: any, language?: string) {
    const res = await fetch('/api/chatbot/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, contextProfile, language })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Chatbot request failed');
    return data;
  }
};
