import React, { useState, useMemo } from 'react';
import { Page, College, NavigationPoint, NavigationPath, User } from './types';
import { AppContext } from './contexts/AppContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CollegeInfoPage from './pages/CollegeInfoPage';
import NavigationPage from './pages/NavigationPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import { AIT_COLLEGE_DATA, AIT_NAV_POINTS, AIT_NAV_PATHS } from './constants';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
    const [collegeData, setCollegeData] = useState<College>(AIT_COLLEGE_DATA);
    const [navPoints, setNavPoints] = useState<NavigationPoint[]>(AIT_NAV_POINTS);
    const [navPaths, setNavPaths] = useState<NavigationPath[]>(AIT_NAV_PATHS);
    const [navigationHistory, setNavigationHistory] = useState<NavigationPath[]>([]);

    const contextValue = useMemo(() => ({
        currentPage,
        setCurrentPage,
        currentUser,
        setCurrentUser,
        selectedCollege,
        setSelectedCollege,
        collegeData,
        setCollegeData,
        navPoints,
        setNavPoints,
        navPaths,
        setNavPaths,
        navigationHistory,
        setNavigationHistory,
    }), [currentPage, currentUser, selectedCollege, collegeData, navPoints, navPaths, navigationHistory]);

    const renderPage = () => {
        switch (currentPage) {
            case Page.Home:
                return <HomePage />;
            case Page.CollegeInfo:
                return <CollegeInfoPage />;
            case Page.Navigation:
                if (!selectedCollege) {
                    return <CollegeInfoPage />;
                }
                return <NavigationPage college={selectedCollege} />;
            case Page.Admin:
                 if (currentUser?.role === 'admin') {
                    return <AdminPage />;
                }
                return <AuthPage />;
            case Page.Auth:
                return <AuthPage />;
            default:
                return <HomePage />;
        }
    };

    return (
        <AppContext.Provider value={contextValue}>
            <div className="min-h-screen bg-brand-light flex flex-col">
                <Header />
                <main className="flex-grow container mx-auto p-4 md:p-8">
                    {renderPage()}
                </main>
                 <footer className="bg-brand-dark text-white text-center p-4">
                    <p>&copy; 2024 AR Campus Navigator. All rights reserved.</p>
                </footer>
            </div>
        </AppContext.Provider>
    );
};

export default App;