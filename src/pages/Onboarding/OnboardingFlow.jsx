import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';

import Welcome from './Welcome';
import IntentSelection from './IntentSelection';
import Consent from './Consent';
import Disclaimer from './Disclaimer';

const steps = ['welcome', 'intent', 'consent', 'disclaimer'];

export default function OnboardingFlow() {
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            completeOnboarding();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSaveIntent = async (intent) => {
        try {
            if (user) {
                await supabase.from('users').update({ onboarding_intent: intent }).eq('id', user.id);
            }
        } catch (error) {
            console.error('Error saving intent:', error);
        }
    };

    const completeOnboarding = async () => {
        try {
            console.log('Completing onboarding for user:', user?.id);
            if (!user) throw new Error('No authenticated user found');

            // 1. Update DB
            const { error: upsertError } = await supabase
                .from('users')
                .upsert({
                    id: user.id,
                    full_name: user.user_metadata?.full_name || 'Innera User',
                    onboarding_completed: true,
                    consent_given: true,
                    consent_date: new Date().toISOString(),
                });

            if (upsertError) {
                console.error('Error completing onboarding (Supabase):', upsertError);
                // Even if DB fails (e.g. RLS), try to move forward if it's just a permissions warning
                // alert('There was an issue saving your profile, but we will proceed.');
            }

            console.log('Onboarding status updated. Redirecting...');

            // 2. Force hard navigation or state update if needed, but standard navigate should work
            // Using window.location to force a full refresh can sometimes clear stuck states
            window.location.href = '/app';

        } catch (error) {
            console.error('Critical Error in completeOnboarding:', error);
            // Fallback
            window.location.href = '/app';
        }
    };

    const renderStep = () => {
        switch (steps[currentStep]) {
            case 'welcome':
                return <Welcome onNext={handleNext} />;
            case 'intent':
                return <IntentSelection onNext={handleNext} onBack={handleBack} onSaveIntent={handleSaveIntent} />;
            case 'consent':
                return <Consent onNext={handleNext} onBack={handleBack} />;
            case 'disclaimer':
                return <Disclaimer onNext={handleNext} onBack={handleBack} />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-cream-200 via-sage-100 to-olive-100">
            {/* Progress bar */}
            <div className="fixed top-0 left-0 right-0 h-2 bg-white/30">
                <motion.div
                    className="h-full bg-brown-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            {/* Content */}
            <div className="min-h-screen flex items-center justify-center p-4 pt-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full max-w-5xl"
                    >
                        {renderStep()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
