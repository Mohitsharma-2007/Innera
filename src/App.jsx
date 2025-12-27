import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { supabase } from './config/supabase';

// Layouts
import MainLayout from './components/Layout/MainLayout';
import ProtectedRoute from './components/Layout/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Auth/Login';
import OnboardingFlow from './pages/Onboarding/OnboardingFlow';
import Dashboard from './pages/Dashboard/MainDashboard';
import InnerProfile from './pages/Dashboard/InnerProfile';
import ChatInterface from './pages/Chat/ChatInterface';
import MoodCheckin from './pages/MoodCheckin/QuickCheckin';

// Tests
import AssessmentPage from './pages/Assessment/AssessmentPage';
import TextTestRouter from './pages/Tests/TextTestRouter';
import TextTestRunner from './pages/Tests/TextTestRunner';
import VisualTestRouter from './pages/Tests/VisualTestRouter';
import VisualTestRunner from './pages/Tests/VisualTestRunner';
import TestResults from './pages/Tests/TestResults';

export default function App() {
    const { setUser, setLoading } = useAuthStore();
    const location = useLocation();

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user || null);
            setLoading(false);
        });

        // Listen for changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user || null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, [setUser, setLoading]);

    return (
        <>
            <Toaster position="top-center" />
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth/login" element={<Login />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/onboarding" element={<OnboardingFlow />} />

                    {/* Main App Layout */}
                    <Route element={<MainLayout />}>
                        <Route path="/app" element={<Dashboard />} />
                        <Route path="/dashboard" element={<Navigate to="/app" replace />} />
                        <Route path="/chat" element={<ChatInterface />} />

                        {/* Tests & Mood */}
                        <Route path="/tests/visual/assessment" element={<AssessmentPage />} />
                        <Route path="/tests/text" element={<TextTestRouter />} />
                        <Route path="/tests/text/:testId" element={<TextTestRunner />} />
                        <Route path="/tests/visual" element={<VisualTestRouter />} />
                        <Route path="/tests/visual/:testId" element={<VisualTestRunner />} />
                        <Route path="/tests/results" element={<TestResults />} />
                        <Route path="/mood" element={<MoodCheckin />} />
                        <Route path="/profile" element={<InnerProfile />} />
                    </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </>
    );
}
