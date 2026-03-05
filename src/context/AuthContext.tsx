import React, { createContext, useContext, useState, useEffect } from 'react';
import type { HSKLevel } from '../data/dictionary';

interface User {
    name: string;
    level?: HSKLevel; // Optional until onboarding is complete
}

interface AuthContextType {
    user: User | null;
    login: (name: string, level?: HSKLevel) => void;
    updateLevel: (level: HSKLevel) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('chinese_srs_user');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('chinese_srs_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('chinese_srs_user');
        }
    }, [user]);

    const login = (name: string, level?: HSKLevel) => setUser({ name, level });

    const updateLevel = (level: HSKLevel) => {
        setUser(prev => prev ? { ...prev, level } : null);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('chinese_srs_state'); // Clear study data on logout too
    };

    return (
        <AuthContext.Provider value={{ user, login, updateLevel, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
