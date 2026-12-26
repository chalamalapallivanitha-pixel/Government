import { dbEngine, UserRecord, SchemeRecord, ScholarshipRecord, LoanRecord } from '../database';

export interface EvaluatedItem<T> {
  item: T;
  matchScore: number;
  matchReasons: string[];
  isEligible: boolean;
}

export class RecommendationEngine {
  public static evaluateUserEligibility(user: UserRecord) {
    const userIncome = user.annual_income || 0;
    const userAge = user.age || 25;
    const userEducation = (user.education || '').toLowerCase();
    const userOccupation = (user.occupation || '').toLowerCase();
    const userState = (user.state || 'All India').toLowerCase();
    const userCategory = (user.category || 'General').toLowerCase();
    const userDisability = (user.disability || 'None').toLowerCase();
    const userGender = (user.gender || 'All').toLowerCase();

    // 1. Evaluate Schemes
    const schemes = dbEngine.getSchemes();
    const evaluatedSchemes = schemes.map(scheme => {
      const matchReasons: string[] = [];
      let score = 50; // base score

      // Income check
      if (userIncome > 0 && scheme.income_limit && userIncome <= scheme.income_limit) {
        score += 25;
        matchReasons.push(`Annual income (₹${userIncome.toLocaleString('en-IN')}) is below scheme limit (₹${scheme.income_limit.toLocaleString('en-IN')})`);
      } else if (scheme.income_limit && userIncome > scheme.income_limit) {
        score -= 30;
      }

      // State check
      if (scheme.state.toLowerCase() === 'all india' || scheme.state.toLowerCase() === userState) {
        score += 15;
        matchReasons.push(`Applicable in your state (${user.state || 'All India'})`);
      }

      // Occupation check
      if (userOccupation && scheme.description.toLowerCase().includes(userOccupation)) {
        score += 15;
        matchReasons.push(`Matches your current occupation (${user.occupation})`);
      }

      // Disability check
      if (userDisability !== 'none' && (scheme.description.toLowerCase().includes('disab') || scheme.eligibility.toLowerCase().includes('disab'))) {
        score += 20;
        matchReasons.push('Provides special provisions for disability support');
      }

      const finalScore = Math.min(100, Math.max(10, score));
      return {
        ...scheme,
        matchScore: finalScore,
        matchReasons: matchReasons.length > 0 ? matchReasons : ['General citizen welfare scheme']
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    // 2. Evaluate Scholarships
    const scholarships = dbEngine.getScholarships();
    const evaluatedScholarships = scholarships.map(scholarship => {
      const matchReasons: string[] = [];
      let score = 40;

      if (userIncome > 0 && scholarship.income_limit && userIncome <= scholarship.income_limit) {
        score += 25;
        matchReasons.push(`Income criteria satisfied (≤ ₹${scholarship.income_limit.toLocaleString('en-IN')})`);
      }

      if (userEducation && scholarship.education.toLowerCase().includes(userEducation)) {
        score += 25;
        matchReasons.push(`Direct match with your education stream (${user.education})`);
      }

      if (userGender === 'female' && scholarship.scholarship_name.toLowerCase().includes('girl')) {
        score += 20;
        matchReasons.push('Dedicated empowerment scholarship for women');
      }

      if (userCategory !== 'general' && (scholarship.scholarship_name.toLowerCase().includes(userCategory) || scholarship.eligibility.toLowerCase().includes(userCategory))) {
        score += 20;
        matchReasons.push(`Targeted scholarship for ${(user.category || 'Reserved').toUpperCase()} category`);
      }

      const finalScore = Math.min(100, Math.max(10, score));
      return {
        ...scholarship,
        matchScore: finalScore,
        matchReasons: matchReasons.length > 0 ? matchReasons : ['Standard educational assistance grant']
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    // 3. Evaluate Loans
    const loans = dbEngine.getLoans();
    const evaluatedLoans = loans.map(loan => {
      const matchReasons: string[] = [];
      let score = 45;

      if (userOccupation && (loan.occupation.toLowerCase().includes(userOccupation) || loan.eligibility.toLowerCase().includes(userOccupation))) {
        score += 30;
        matchReasons.push(`Tailored for your profession/occupation (${user.occupation})`);
      }

      if (userIncome > 0 && loan.income_limit && userIncome <= loan.income_limit) {
        score += 20;
        matchReasons.push(`Qualifies for concessional interest subvention under income limit`);
      }

      const finalScore = Math.min(100, Math.max(10, score));
      return {
        ...loan,
        matchScore: finalScore,
        matchReasons: matchReasons.length > 0 ? matchReasons : ['Government backed credit program']
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    // Overall metrics
    let profileFields = [user.name, user.email, user.age, user.gender, user.education, user.occupation, user.annual_income, user.state, user.category];
    let filledFields = profileFields.filter(f => f !== undefined && f !== null && f !== '').length;
    let completionPercentage = Math.round((filledFields / profileFields.length) * 100);

    return {
      matchScore: evaluatedSchemes[0] ? evaluatedSchemes[0].matchScore : 85,
      eligibleSchemes: evaluatedSchemes,
      eligibleScholarships: evaluatedScholarships,
      eligibleLoans: evaluatedLoans,
      summary: {
        totalEligible: evaluatedSchemes.length + evaluatedScholarships.length + evaluatedLoans.length,
        highestMatchCategory: evaluatedSchemes[0] ? evaluatedSchemes[0].category : 'General Welfare',
        profileCompletion: completionPercentage
      }
    };
  }
}
