
import React, { useContext, useState } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Page } from '../types';
import { logout, isAdmin } from '../services/authService';

const Header: React.FC = () => {
    const { currentPage, setCurrentPage, currentUser, setCurrentUser } = useContext(AppContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setCurrentUser(null);
        setCurrentPage(Page.Home);
    };

    const navItems = [
        { page: Page.Home, label: 'Home' },
        { page: Page.CollegeInfo, label: 'College Info' },
    ];

    // Only show Admin link if user is verified admin
    const showAdminLink = currentUser?.role === 'admin' && isAdmin();

    const NavLink: React.FC<{ page: Page; label: string }> = ({ page, label }) => (
        <button
            onClick={() => {
                setCurrentPage(page);
                setIsMenuOpen(false);
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === page
                    ? 'bg-brand-accent text-brand-dark'
                    : 'text-white hover:bg-brand-secondary'
            }`}
        >
            {label}
        </button>
    );
    
    return (
        <header className="bg-brand-primary shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-xl font-bold">AR Navigator</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        {navItems.map(item => <NavLink key={item.page} {...item} />)}
                        {showAdminLink && <NavLink page={Page.Admin} label="Admin" />}
                        {currentUser ? (
                            <div className="flex items-center space-x-2">
                                <span className="text-brand-accent text-sm font-medium">{currentUser.email}</span>
                                <button onClick={handleLogout} className="px-4 py-2 rounded-md text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors">Logout</button>
                            </div>
                        ) : (
                            <NavLink page={Page.Auth} label="Login" />
                        )}
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-brand-dark px-2 pt-2 pb-3 space-y-1 sm:px-3">
                     {navItems.map(item => <NavLink key={item.page} {...item} />)}
                     {currentUser?.role === 'admin' && <NavLink page={Page.Admin} label="Admin" />}
                     {currentUser ? (
                        <button onClick={handleLogout} className="w-full text-left px-4 py-2 rounded-md text-sm font-medium text-white bg-red-500 hover:bg-red-600">Logout</button>
                    ) : (
                        <NavLink page={Page.Auth} label="Login" />
                    )}
                </div>
            )}
        </header>
    );
};

export default Header;
