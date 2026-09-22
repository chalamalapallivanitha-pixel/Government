import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VoiceGuidanceWidget } from './components/VoiceGuidanceWidget';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { CompleteProfile } from './pages/CompleteProfile';
import { GovernmentSchemes } from './pages/GovernmentSchemes';
import { Scholarships } from './pages/Scholarships';
import { GovernmentLoans } from './pages/GovernmentLoans';
import { SchemeDetails } from './pages/SchemeDetails';
import { Applications } from './pages/Applications';
import { Chatbot } from './pages/Chatbot';
import { About } from './pages/About';
import { FraudDetection } from './pages/FraudDetection';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col font-sans pb-16">
            <Navbar />

            <div className="flex-1">
              <Routes>
                {/* Public Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/schemes" element={<GovernmentSchemes />} />
                <Route path="/schemes/:id" element={<SchemeDetails />} />
                <Route path="/scholarships" element={<Scholarships />} />
                <Route path="/loans" element={<GovernmentLoans />} />
                <Route path="/fraud-detection" element={<FraudDetection />} />
                <Route path="/chatbot" element={<Chatbot />} />
                <Route path="/about" element={<About />} />

                {/* Protected Citizen Pages */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/complete-profile"
                  element={
                    <ProtectedRoute>
                      <CompleteProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/applications"
                  element={
                    <ProtectedRoute>
                      <Applications />
                    </ProtectedRoute>
                  }
                />

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>

            <VoiceGuidanceWidget />
            <Footer />
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

