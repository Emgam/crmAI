import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    email: string;
    fullName: string;
    token: string;
}

interface AuthContextType {
    user: User | null;
    login: (token: string, email: string, fullName: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('email');
        const fullName = localStorage.getItem('fullName');
        if (token && email && fullName) {
            setUser({ token, email, fullName });
        }
    }, []);

    const login = (token: string, email: string, fullName: string) => {
        localStorage.setItem('token', token);
        localStorage.setItem('email', email);
        localStorage.setItem('fullName', fullName);
        setUser({ token, email, fullName });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        localStorage.removeItem('fullName');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
