import { create } from 'zustand';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

interface AuthState {
    user: FirebaseAuthTypes.User | null;
    isLoading: boolean;
    initializing: boolean;
    setUser: (user: FirebaseAuthTypes.User | null) => void;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    initialize: () => () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: false,
    initializing: true,
    setUser: (user) => set({ user }),
    signIn: async (email, password) => {
        set({ isLoading: true });
        try {
            await auth().signInWithEmailAndPassword(email, password);
        } catch (error) {
            console.error('Sign in error:', error);
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },
    signUp: async (email, password) => {
        set({ isLoading: true });
        try {
            await auth().createUserWithEmailAndPassword(email, password);
        } catch (error) {
            console.error('Sign up error:', error);
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },
    signOut: async () => {
        set({ isLoading: true });
        try {
            await auth().signOut();
            set({ user: null });
        } catch (error) {
            console.error('Sign out error:', error);
        } finally {
            set({ isLoading: false });
        }
    },
    initialize: () => {
        const subscriber = auth().onAuthStateChanged((user) => {
            set({ user, initializing: false });
        });
        return subscriber;
    },
}));
