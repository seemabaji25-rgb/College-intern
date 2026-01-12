"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const router = useRouter();

    useEffect(() => {
        // Check local storage on mount
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (role) => {
        // Simulate login
        const mockUser = {
            id: '1',
            name: role === 'student' ? 'Alex Kumar' : 'Dr. Sarah Wilson',
            role: role,
            email: role === 'student' ? 'alex@university.edu' : 'sarah@university.edu'
        };

        setUser(mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));

        // Redirect based on role
        if (role === 'student') router.push('/student');
        else router.push('/admin');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        router.push('/');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
