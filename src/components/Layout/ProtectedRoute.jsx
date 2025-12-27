import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { supabase } from '../../config/supabase';
import { useEffect, useState } from 'react';

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuthStore();
    const [checkingOnboarding, setCheckingOnboarding] = useState(true);
    const [needsOnboarding, setNeedsOnboarding] = useState(false);

    useEffect(() => {
        async function checkOnboardingStatus() {
            if (!user) {
                setCheckingOnboarding(false);
                return;
            }

            try {
                // Check Local Storage First (Fastest & Fallback)
                const localCompleted = localStorage.getItem('innera_onboarding_completed');
                if (localCompleted === 'true') {
                    setNeedsOnboarding(false);
                    return;
                }

                const { data } = await supabase
                    .from('users')
                    .select('onboarding_completed')
                    .eq('id', user.id)
                    .maybeSingle();

                // If DB says completed, sync local storage
                if (data?.onboarding_completed) {
                    localStorage.setItem('innera_onboarding_completed', 'true');
                    setNeedsOnboarding(false);
                } else {
                    setNeedsOnboarding(true);
                }
            } catch (error) {
                console.error('Error checking onboarding:', error);
                // On error, if local storage said yes, we would have returned.
                // If not, default to "needs onboarding" to be safe, OR better:
                // if error (like 406 or network), maybe let them in? 
                // For safety, let's stick to true, but user can click "Done" again.
                setNeedsOnboarding(true);
            } finally {
                setCheckingOnboarding(false);
            }
        }

        checkOnboardingStatus();
    }, [user]);

    if (loading || checkingOnboarding) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream-200">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-brown-500 mx-auto"></div>
                    <p className="mt-4 text-brown-700 font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    if (needsOnboarding && !window.location.pathname.includes('/onboarding')) {
        return <Navigate to="/onboarding" replace />;
    }

    // If onboarding is done but user tries to access onboarding page, redirect to app
    if (!needsOnboarding && window.location.pathname.includes('/onboarding')) {
        return <Navigate to="/app" replace />;
    }

    return children || <Outlet />;
}
