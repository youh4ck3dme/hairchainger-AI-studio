import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

interface AuthContextType {
    isAuthenticated: boolean;
    isAdmin: boolean;
    login: () => void;
    loginAdmin: () => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        try {
            return window.localStorage.getItem('papi_auth_user') === 'true';
        } catch {
            return false;
        }
    });

    const [isAdmin, setIsAdmin] = useState<boolean>(() => {
        try {
            return window.localStorage.getItem('papi_auth_admin') === 'true';
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem('papi_auth_user', String(isAuthenticated));
        } catch (error) {
            console.warn('Could not save user auth state to localStorage', error);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        try {
            window.localStorage.setItem('papi_auth_admin', String(isAdmin));
        } catch (error) {
            console.warn('Could not save admin auth state to localStorage', error);
        }
    }, [isAdmin]);

    const login = () => setIsAuthenticated(true);
    const loginAdmin = () => setIsAdmin(true);
    const logout = () => {
        setIsAuthenticated(false);
        setIsAdmin(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, isAdmin, login, loginAdmin, logout }}>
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
