# NavaSetu – AI-Powered Government Scheme Discovery, Eligibility Prediction and Application Assistant

NavaSetu is a clean, scalable, full-stack citizen welfare portal designed for discovering Indian central & state government schemes, higher education scholarships, and micro-loans based on citizen profile parameters.

## 🚀 Key Features

- **Auth & Citizen Profile**: Secure JWT authentication, user registration, login, and full profile data collection (Name, Age, Gender, Education, Occupation, Annual Income, State, District, Category, Disability).
- **Rule-Based Recommendation Engine**: Automatically computes matching scores and eligibility reasons for schemes, scholarships, and loans.
- **Directories**:
  - **Government Schemes**: Filter by category, state, search query, income limit.
  - **Scholarships**: Filter by degree level, category grants.
  - **Loans**: MUDRA, PM Vidya Lakshmi education credit, Stand-Up India.
- **Application Tracking**: Direct digital applications through NavaSetu with unique tracking codes (`NV-XXXXXX`) and downloadable receipt slips.
- **AI Scheme Assistant**: AI-powered conversational helpdesk for instant government scheme rules and document checklists.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS, React Router DOM, Lucide Icons, Motion.
- **Backend**: Node.js, Express, TypeScript, JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`), Google GenAI SDK.
- **Database & Data Layer**: Persistent DB engine with relational models, initial official datasets (`schemes.json`, `scholarships.json`, `loans.json`), and CSV importer utility (`csv_importer.ts`).

## 📁 Project Structure

```
NavaSetu/
├── backend/
│   ├── data/
│   │   ├── schemes.json
│   │   ├── scholarships.json
│   │   ├── loans.json
│   │   └── csv_importer.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── profile.ts
│   │   ├── schemes.ts
│   │   ├── scholarships.ts
│   │   ├── loans.ts
│   │   ├── recommendations.ts
│   │   └── applications.ts
│   ├── services/
│   │   └── recommendationService.ts
│   ├── utils/
│   │   └── authMiddleware.ts
│   └── database.ts
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   ├── SchemeCard.tsx
│   │   ├── ScholarshipCard.tsx
│   │   ├── LoanCard.tsx
│   │   ├── ProfileForm.tsx
│   │   ├── RecommendationCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ProtectedRoute.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── CompleteProfile.tsx
│   │   ├── GovernmentSchemes.tsx
│   │   ├── Scholarships.tsx
│   │   ├── GovernmentLoans.tsx
│   │   ├── SchemeDetails.tsx
│   │   ├── Applications.tsx
│   │   ├── Chatbot.tsx
│   │   └── About.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── server.ts
├── package.json
├── .env.example
└── README.md
```

## 🔄 First Working Flow

1. Register Account (`/register`)
2. Login (`/login`)
3. Complete Profile (`/complete-profile`) -> Save Profile
4. Display Profile & Recommended Schemes on Dashboard (`/dashboard`)
5. Submit Scheme Application & Download Receipt (`/applications`)
