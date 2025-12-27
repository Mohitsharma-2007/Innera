import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            loading: true,
            setUser: (user) => set({ user }),
            setLoading: (loading) => set({ loading }),
            logout: () => set({ user: null }),
        }),
        {
            name: 'innera-auth',
        }
    )
);
