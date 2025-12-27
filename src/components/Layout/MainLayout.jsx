import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Activity, FileText, LogOut, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { signOut } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';

export default function MainLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout: clearAuth } = useAuthStore();
    // Initialize from localStorage or System Preference
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            if (saved) return saved === 'dark';
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    // Toggle Dark Mode
    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const handleLogout = async () => {
        await signOut();
        clearAuth();
        navigate('/auth/login');
    };

    const navItems = [
        { path: '/app', icon: <LayoutDashboard size={22} />, label: 'MyNest' },
        { path: '/chat', icon: <MessageSquare size={22} />, label: 'Chat' },
        { path: '/tests/results', icon: <Activity size={22} />, label: 'My Profile' },
        { path: '/mood', icon: <FileText size={22} />, label: 'Mood Log' },
    ];

    return (
        <div className="flex h-screen bg-[#FDFBF9] dark:bg-gray-900 transition-colors duration-300 font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-20 md:w-64 flex flex-col justify-between py-6 px-4 bg-[#FDFBF9] dark:bg-gray-900 z-20">
                <div>
                    {/* Logo */}
                    <div className="flex items-center gap-3 px-2 mb-10">
                        <img src="/innera.png" alt="Innera" className="w-8 h-8 object-contain" />
                        <h1 className="text-xl font-bold tracking-tight text-gray-800 dark:text-white hidden md:block">
                            Innera
                        </h1>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${location.pathname === item.path
                                    ? 'bg-[#1C1C1E] text-white shadow-lg shadow-black/5 dark:bg-white dark:text-black'
                                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                                    }`}
                            >
                                <span>{item.icon}</span>
                                <span className="hidden md:block font-medium text-sm tracking-wide">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-2">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all"
                    >
                        {darkMode ? <Sun size={22} /> : <Moon size={22} />}
                        <span className="hidden md:block font-medium text-sm">Theme</span>
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-all"
                    >
                        <LogOut size={22} />
                        <span className="hidden md:block font-medium text-sm">Log out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area - "The Sheet" */}
            <main className="flex-1 my-2 mr-2 md:my-4 md:mr-4 bg-[#F3F6F6] dark:bg-black rounded-[2.5rem] relative overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/10">
                {/* Decorative background blobs/gradients for 'glass' feel */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-3xl opacity-50" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50" />
                </div>

                <div className="h-full overflow-auto relative z-10 p-8 md:p-12 scrollbar-hide">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
