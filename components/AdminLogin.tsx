import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../hooks/useNotification';
import { Icon } from './Icons';
import Logo from './Logo';

const AdminLogin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { loginAdmin } = useAuth();
    const { addNotification } = useNotification();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Static credentials for demo purposes
        if (email === 'admin@papi.sk' && password === 'password123') {
            loginAdmin();
            addNotification({
                type: 'success',
                title: 'Admin Login Successful',
                message: 'Welcome to the admin panel.',
            });
        } else {
            addNotification({
                type: 'error',
                title: 'Login Failed',
                message: 'Invalid email or password.',
            });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 content-pane">
                <div>
                    <Logo className="mx-auto h-24 w-auto" />
                    <h2 className="mt-6 text-center text-3xl font-serif font-bold text-white">
                        Admin Panel Login
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input rounded-t-md"
                                placeholder="Email address (admin@papi.sk)"
                            />
                        </div>
                        <div>
                            <label htmlFor="password-sr" className="sr-only">Password</label>
                            <input
                                id="password-sr"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-input rounded-b-md"
                                placeholder="Password (password123)"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)]"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
