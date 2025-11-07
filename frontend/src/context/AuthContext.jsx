import { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import api from '../config/api';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        checkUser();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                setUser(session.user);
                fetchProfile(session.user.id);
            } else {
                setUser(null);
                setProfile(null);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const checkUser = async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUser(session.user);
                await fetchProfile(session.user.id);
            }
        } catch (error) {
            console.error('Error checking user:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchProfile = async (userId) => {
        try {
            const response = await api.get(`/users/${userId}`);
            setProfile(response.data.data);
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
    };

    const signup = async (email, password, fullName, role = 'student') => {
        try {
            const response = await api.post('/auth/signup', {
                email,
                password,
                full_name: fullName,
                role
            });

            if (response.data.success) {
                const { session, user, profile } = response.data.data;
                
                if (session) {
                    localStorage.setItem('access_token', session.access_token);
                    localStorage.setItem('refresh_token', session.refresh_token);
                }

                setUser(user);
                setProfile(profile);
                toast.success('Compte créé avec succès !');
                return { success: true };
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Erreur lors de l\'inscription';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });

            if (response.data.success) {
                const { session, user, profile } = response.data.data;

                localStorage.setItem('access_token', session.access_token);
                localStorage.setItem('refresh_token', session.refresh_token);

                setUser(user);
                setProfile(profile);
                toast.success('Connexion réussie !');
                return { success: true };
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Erreur de connexion';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            await supabase.auth.signOut();
            setUser(null);
            setProfile(null);
            toast.success('Déconnexion réussie');
        }
    };

    const updateProfile = async (updates) => {
        try {
            const response = await api.put(`/users/${user.id}`, updates);
            if (response.data.success) {
                setProfile(response.data.data);
                toast.success('Profil mis à jour');
                return { success: true };
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Erreur de mise à jour';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const value = {
        user,
        profile,
        loading,
        signup,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isStudent: profile?.role === 'student',
        isInstructor: profile?.role === 'instructor' || profile?.role === 'admin',
        isAdmin: profile?.role === 'admin'
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export default AuthContext;

