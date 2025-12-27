import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';
import { ArrowRight, Brain, Calendar, MessageSquare, Plus, Activity, Zap } from 'lucide-react';

export default function MainDashboard() {
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState(null);
    const [recentMoods, setRecentMoods] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const { data: profileData } = await supabase
                    .from('psychological_profiles')
                    .select('*')
                    .eq('user_id', user.id)
                    .single();
                if (profileData) setProfile(profileData.analysis || profileData);

                const { data: moodData } = await supabase
                    .from('mood_logs')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(5);
                if (moodData) setRecentMoods(moodData);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'Friend';
    const hasData = !!profile;

    if (loading) return <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white"></div></div>;

    return (
        <div className="space-y-8 fade-in">
            {/* Unique "Mindnest" Header */}
            <div className="flex flex-col xl:flex-row gap-6">
                {/* Greeting Card */}
                <div className="flex-1 bg-[#E8ECEA] dark:bg-gray-800 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[280px] flex flex-col justify-center">
                    <div className="relative z-10 max-w-lg">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 tracking-tight">
                            Hi, {firstName}! 👏
                        </h1>
                        <p className="text-lg text-gray-500 dark:text-gray-300 font-medium leading-relaxed">
                            {hasData
                                ? "Your mind is evolving. Let's explore your latest patterns."
                                : "Let's help you stay on top of your mental health journey."}
                        </p>
                    </div>
                    {/* Abstract Header Decoration */}
                    <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
                        <svg className="absolute right-[-100px] top-[-100px] w-[500px] h-[500px] opacity-10 dark:opacity-5 text-green-500" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                            <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,85.8,-8.1C81.5,4.2,70.2,14.5,60.8,23.4C51.5,32.3,44,39.8,35.6,46.9C27.2,54,17.9,60.7,6.8,65.3C-4.3,69.9,-17.2,72.4,-29.4,69.5C-41.6,66.6,-53.1,58.3,-62.4,47.8C-71.7,37.3,-78.8,24.6,-81.4,10.9C-84,-2.8,-82.1,-17.5,-73.9,-28.9C-65.7,-40.3,-51.2,-48.4,-37.5,-55.8C-23.8,-63.2,-10.9,-69.9,0.9,-71.4C12.7,-72.9,25.4,-69.3,30.5,-83.6L44.7,-76.4Z" transform="translate(100 100)" />
                        </svg>
                    </div>
                </div>

                {/* Side Stats Card */}
                <div className="xl:w-[400px] bg-[#F4EFEB] dark:bg-gray-800 rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden ring-1 ring-black/5">
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-xl shadow-sm">
                                🧘‍♀️
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-white">Your wellness guide</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Weekly Insight</p>
                            </div>
                        </div>
                        <div className="h-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
                            <div className="h-full bg-orange-400 w-2/3 rounded-full" />
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            You're balancing stress well. Try a visual test to confirm.
                        </p>
                    </div>
                    {/* Sine wave decoration */}
                    <svg className="absolute bottom-4 right-0 w-full opacity-20" height="50" viewBox="0 0 100 20">
                        <path fill="none" stroke="#EA580C" strokeWidth="2" d="M0 10 Q 25 20 50 10 T 100 10" />
                    </svg>
                </div>
            </div>

            {/* "Due Now" / Action Grid */}
            <div>
                <div className="flex justify-between items-center mb-6 px-2">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Recommended Actions</h2>
                    <button className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-colors">
                        <Plus size={16} className="text-gray-500" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {/* Card 1: Benchmark / Profile */}
                    <Link to={hasData ? "/profile" : "/tests/visual/assessment"} className="group relative h-48 rounded-[2rem] p-6 bg-[#A7B5D5] dark:bg-blue-900/50 overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                            {/* Abstract Pattern - Circles */}
                            <svg width="100%" height="100%">
                                <circle cx="80%" cy="20%" r="50" fill="white" fillOpacity="0.3" />
                                <circle cx="10%" cy="90%" r="30" fill="white" fillOpacity="0.2" />
                            </svg>
                        </div>
                        <div className="relative z-10 flex flex-col justify-between h-full text-white">
                            <span className="font-medium text-lg w-2/3 leading-tight">
                                {hasData ? <>View Inner<br />Profile</> : <>Determine<br />Benchmark</>}
                            </span>
                            <div className="self-end bg-white/20 p-2 rounded-full backdrop-blur-sm">
                                <ArrowRight size={20} />
                            </div>
                        </div>
                    </Link>

                    {/* Card 2: Subscription / Chat */}
                    <Link to="/chat" className="group relative h-48 rounded-[2rem] p-6 bg-[#B5A893] dark:bg-amber-900/50 overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                            {/* Abstract Pattern - Wavvy */}
                            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" fillOpacity="0.2" />
                            </svg>
                        </div>
                        <div className="relative z-10 flex flex-col justify-between h-full text-white">
                            <span className="font-medium text-lg w-2/3 leading-tight">Consult your<br />Companion</span>
                            <div className="self-end bg-white/20 p-2 rounded-full backdrop-blur-sm">
                                <MessageSquare size={20} />
                            </div>
                        </div>
                    </Link>

                    {/* Card 3: Allergies / Mood Log */}
                    <Link to="/mood" className="group relative col-span-1 lg:col-span-1 h-48 rounded-[2rem] p-6 bg-[#EFA888] dark:bg-orange-800/50 overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="absolute top-[-20px] left-[-20px] w-24 h-24 bg-yellow-300/30 rounded-full blur-xl" />
                        <div className="relative z-10 flex flex-col justify-between h-full text-white">
                            <span className="font-medium text-lg w-2/3 leading-tight">Log Current<br />Mood</span>
                            <div className="self-end bg-white/20 p-2 rounded-full backdrop-blur-sm">
                                <Zap size={20} />
                            </div>
                            {/* Mini chart visual */}
                            <div className="absolute bottom-4 left-6 w-12 h-12 border-t-4 border-r-4 border-white/30 rounded-tr-xl" />
                        </div>
                    </Link>

                    {/* Card 4: Pharmacy / Other Tests */}
                    <Link to="/tests/visual" className="group relative h-48 rounded-[2rem] p-6 bg-[#86B4AC] dark:bg-teal-900/50 overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 bg-white/20 rounded-full" />
                        <div className="absolute top-[20%] right-[30%] w-8 h-8 bg-blue-300/30 rounded-full" />
                        <div className="relative z-10 flex flex-col justify-between h-full text-white">
                            <span className="font-medium text-lg w-2/3 leading-tight">Visual<br />Exploration</span>
                            <div className="self-end bg-white/20 p-2 rounded-full backdrop-blur-sm">
                                <Activity size={20} />
                            </div>
                        </div>
                    </Link>

                    {/* Wide Task Card */}
                    <div className="md:col-span-2 bg-[#D1CFCD] dark:bg-gray-700 rounded-[2rem] p-6 relative overflow-hidden min-h-[192px] group cursor-pointer transition-transform hover:-translate-y-1">
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <h3 className="text-white text-lg font-medium">Recent Activity</h3>
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {recentMoods.length > 0 ? recentMoods.map((mood, i) => (
                                    <div key={i} className="flex-shrink-0 bg-white/90 dark:bg-gray-800 p-3 rounded-2xl w-24 text-center shadow-sm">
                                        <div className="text-2xl mb-1">{mood.mood_emoji}</div>
                                        <div className="text-xs font-bold text-gray-500 capitalize">{mood.mind_state}</div>
                                    </div>
                                )) : (
                                    <div className="text-white/70 text-sm">No recent activity recorded.</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Upload Card Replacement */}
                    <div className="md:col-span-2 bg-[#CBCD85] dark:bg-yellow-900/50 rounded-[2rem] p-6 relative overflow-hidden min-h-[192px] group cursor-pointer transition-transform hover:-translate-y-1">
                        <div className="relative z-10 text-white">
                            <h3 className="text-lg font-medium mb-1">Upgrade your plan</h3>
                            <p className="text-white/80 text-sm max-w-xs">Get access to premium visual tests and deep-dive analysis.</p>
                        </div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-tl-[3rem]" />
                        <div className="absolute bottom-6 right-6 bg-black/80 text-white text-xs px-4 py-2 rounded-full font-bold">
                            Go Pro
                        </div>
                    </div>

                </div>
            </div>

            {/* Create New Task Bar */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100 dark:border-gray-700">
                <span className="text-gray-400 pl-4 font-medium">Add New Check-in Note...</span>
                <button className="bg-[#2D1A3C] dark:bg-purple-600 text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide">
                    SAVE ENTRY
                </button>
            </div>
        </div>
    );
}
