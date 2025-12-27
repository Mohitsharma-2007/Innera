import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';
import { Brain, TrendingUp, Shield, Zap, Activity, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function InnerProfile() {
    const location = useLocation();
    const { user } = useAuthStore();

    // Priority: 1. Navigation State, 2. LocalStorage Cache, 3. Null (Fetch)
    const [profile, setProfile] = useState(() => {
        if (location.state?.profileData) return location.state.profileData;
        const cached = localStorage.getItem('innera_latest_profile');
        return cached ? JSON.parse(cached) : null;
    });

    const [loading, setLoading] = useState(!profile);

    // Save current profile to cache whenever it updates
    useEffect(() => {
        if (profile) {
            localStorage.setItem('innera_latest_profile', JSON.stringify(profile));
        }
    }, [profile]);

    useEffect(() => {
        if (profile) {
            setLoading(false);
            return;
        }

        const fetchProfile = async () => {
            if (!user) return;
            try {
                const { data } = await supabase
                    .from('psychological_profiles')
                    .select('*')
                    .eq('user_id', user.id)
                    .single();

                if (data) {
                    setProfile(data.analysis || data);
                }
            } catch (error) {
                console.error('Error fetching profile:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [user]); // Removed 'profile' from dep array to avoid loops, handled by initial state check

    if (loading) return (
        <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black dark:border-white"></div>
        </div>
    );

    if (!profile) return (
        <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 flex flex-col items-center justify-center p-8 text-center">
            <Brain size={64} className="text-gray-300 mb-6" />
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No Profile Found</h1>
            <p className="text-gray-500 mb-8">Complete the assessment to unlock your Inner DNA.</p>
            <Link to="/tests/visual" className="bg-black dark:bg-white dark:text-black text-white px-8 py-3 rounded-full font-bold">
                Start Assessment
            </Link>
        </div>
    );

    // Helper to safely access nested traits
    const getTrait = (key) => profile.traits?.[key] || { score: 0, label: 'Unknown' };

    return (
        <div className="min-h-screen bg-[#FDFBF9] dark:bg-neutral-900 p-6 md:p-12 font-sans transition-colors duration-300">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto space-y-8"
            >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-200 dark:border-white/10 pb-8">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <Link to="/dashboard" className="p-2 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 transition-colors">
                                <ArrowLeft size={20} className="text-gray-600 dark:text-white" />
                            </Link>
                            <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-xs font-bold uppercase tracking-wider">
                                {profile.dominant_archetype || 'Archetype Loading...'}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                            Your Psychological DNA
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
                            {profile.summary || "Your unique mental fingerprint has been mapped."}
                        </p>
                    </div>
                    <div className="text-right hidden md:block">
                        <span className="text-xs text-gray-400 block mb-1">LAST UPDATED</span>
                        <span className="font-mono text-gray-600 dark:text-gray-400">{new Date().toLocaleDateString()}</span>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Column 1: Core Traits */}
                    <div className="lg:col-span-2 space-y-6">
                        <section className="bg-white dark:bg-white/5 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-white/5">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 dark:text-white">
                                <Activity className="text-blue-500" /> Core Traits
                            </h2>
                            <div className="space-y-6">
                                {['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'].map((traitKey) => {
                                    const trait = getTrait(traitKey);
                                    return (
                                        <div key={traitKey} className="group">
                                            <div className="flex justify-between mb-2">
                                                <span className="capitalize font-medium text-gray-700 dark:text-gray-200">{traitKey}</span>
                                                <span className="text-sm text-gray-500">{trait.label}</span>
                                            </div>
                                            <div className="h-3 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${trait.score}%` }}
                                                    transition={{ duration: 1, delay: 0.2 }}
                                                    className={`h-full rounded-full ${trait.score > 70 ? 'bg-green-500' : trait.score > 40 ? 'bg-blue-500' : 'bg-orange-500'
                                                        }`}
                                                />
                                            </div>
                                            <p className="text-xs text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {trait.desc}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        <section className="bg-[#1f2937] text-white rounded-[2rem] p-8 shadow-lg relative overflow-hidden">
                            <div className="relative z-10">
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <Zap className="text-yellow-400" /> AI Insights
                                </h2>
                                <div className="space-y-4">
                                    {profile.insights?.map((insight, i) => (
                                        <div key={i} className="flex gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/5">
                                            <span className="text-yellow-400 font-mono">0{i + 1}</span>
                                            <p className="font-light">{insight}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Abstract bg decoration */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
                        </section>
                    </div>

                    {/* Column 2: Emotional Health & Actions */}
                    <div className="space-y-6">
                        <section className="bg-purple-50 dark:bg-purple-900/20 rounded-[2rem] p-8 border border-purple-100 dark:border-white/5">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-purple-900 dark:text-purple-100">
                                <Shield className="text-purple-500" /> Emotional State
                            </h2>
                            <div className="text-center py-6">
                                <div className="text-5xl font-bold text-purple-600 dark:text-purple-300 mb-2">
                                    {profile.emotional_health?.stability_score || 0}%
                                </div>
                                <div className="text-sm uppercase tracking-widest text-purple-400 font-medium">Stability Score</div>
                            </div>
                            <div className="space-y-4 mt-6">
                                <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl">
                                    <div className="text-xs text-gray-500 uppercase mb-1">Primary Need</div>
                                    <div className="font-medium text-gray-800 dark:text-white capitalize">{profile.emotional_health?.primary_need}</div>
                                </div>
                                <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl">
                                    <div className="text-xs text-gray-500 uppercase mb-1">Stress Level</div>
                                    <div className="font-medium text-gray-800 dark:text-white capitalize">{profile.emotional_health?.stress_level}</div>
                                </div>
                            </div>
                        </section>

                        <div className="bg-black dark:bg-white text-white dark:text-black rounded-[2rem] p-8 text-center">
                            <h3 className="text-xl font-bold mb-4">Recommended Companion</h3>
                            <p className="text-white/60 dark:text-black/60 mb-6 text-sm">
                                Based on your profile, we suggest chatting with:
                            </p>
                            <Link to="/chat" className="inline-block w-full py-4 bg-white/20 dark:bg-black/10 rounded-xl font-bold hover:bg-white/30 transition-colors uppercase tracking-wider">
                                Start Session
                            </Link>
                        </div>
                    </div>

                </div>
            </motion.div>
        </div>
    );
}
