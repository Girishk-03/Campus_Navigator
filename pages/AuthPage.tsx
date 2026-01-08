
import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Page } from '../types';
import { loginAdmin, loginStudent } from '../services/authService';

type AuthMode = 'student' | 'admin';

const AuthPage: React.FC = () => {
    const [mode, setMode] = useState<AuthMode>('student');
    const { setCurrentUser, setCurrentPage } = useContext(AppContext);
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);
        setLoading(true);

        try {
            if (mode === 'admin') {
                // Admin login requires password
                if (!password) {
                    setError('Password is required for admin login.');
                    setLoading(false);
                    return;
                }

                const result = await loginAdmin(email, password);
                if (result.success && result.user) {
                    setCurrentUser(result.user);
                    setSuccessMessage('Admin login successful! Redirecting...');
                    setTimeout(() => {
                        setCurrentPage(Page.Admin);
                    }, 1000);
                } else {
                    setError(result.error || 'Login failed.');
                }
            } else {
                // Student login (simplified - no password required)
                const result = await loginStudent(email);
                if (result.success && result.user) {
                    setCurrentUser(result.user);
                    setSuccessMessage('Login successful! Redirecting...');
                    setTimeout(() => {
                        setCurrentPage(Page.Home);
                    }, 1000);
                } else {
                    setError(result.error || 'Login failed.');
                }
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleModeChange = (newMode: AuthMode) => {
        setMode(newMode);
        setEmail('');
        setPassword('');
        setError(null);
        setSuccessMessage(null);
    };

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-brand-dark">
                        {mode === 'admin' ? 'Admin Login' : 'Student Access'}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        {mode === 'admin' 
                            ? 'Secure admin portal access' 
                            : 'Quick access for students and parents'}
                    </p>
                </div>
                
                <div className="flex border-b border-gray-200">
                    <button 
                        onClick={() => handleModeChange('student')} 
                        className={`flex-1 py-2 text-center font-medium transition-colors ${mode === 'student' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Student
                    </button>
                    <button 
                        onClick={() => handleModeChange('admin')} 
                        className={`flex-1 py-2 text-center font-medium transition-colors ${mode === 'admin' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Admin
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                        <div className="flex">
                            <svg className="h-5 w-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                )}

                {successMessage && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                        <div className="flex">
                            <svg className="h-5 w-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <p className="text-sm text-green-700">{successMessage}</p>
                        </div>
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1">
                                Email address
                            </label>
                            <input 
                                id="email-address" 
                                name="email" 
                                type="email" 
                                autoComplete="email" 
                                required 
                                value={email} 
                                onChange={e => setEmail(e.target.value)} 
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary sm:text-sm" 
                                placeholder={mode === 'admin' ? 'admin@acharya.edu' : 'your.email@example.com'} 
                            />
                        </div>
                        
                        {mode === 'admin' && (
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                    Password
                                </label>
                                <input 
                                    id="password" 
                                    name="password" 
                                    type="password" 
                                    autoComplete="current-password" 
                                    required 
                                    value={password} 
                                    onChange={e => setPassword(e.target.value)} 
                                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary sm:text-sm" 
                                    placeholder="Enter admin password" 
                                />
                            </div>
                        )}
                    </div>

                    {mode === 'admin' && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                            <div className="flex">
                                <svg className="h-5 w-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <p className="text-xs text-yellow-700">
                                    Admin access requires valid credentials. Multiple failed attempts will result in temporary lockout.
                                </p>
                            </div>
                        </div>
                    )}

                    <div>
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Authenticating...
                                </span>
                            ) : (
                                mode === 'admin' ? 'Login as Admin' : 'Continue as Student'
                            )}
                        </button>
                    </div>
                </form>

                {mode === 'admin' && (
                    <div className="mt-4 text-center text-xs text-gray-500">
                        <p>Protected by secure authentication</p>
                        <p className="mt-1">Session expires after 1 hour of inactivity</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthPage;
