
import React, { createContext } from 'react';
import { Page, User, College, NavigationPoint, NavigationPath } from '../types';

interface IAppContext {
    currentPage: Page;
    // Fix: Updated setter types to allow functional updates, resolving the error in NavigationPage.tsx.
    setCurrentPage: React.Dispatch<React.SetStateAction<Page>>;
    currentUser: User | null;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
    selectedCollege: College | null;
    setSelectedCollege: React.Dispatch<React.SetStateAction<College | null>>;
    collegeData: College;
    setCollegeData: React.Dispatch<React.SetStateAction<College>>;
    navPoints: NavigationPoint[];
    setNavPoints: React.Dispatch<React.SetStateAction<NavigationPoint[]>>;
    navPaths: NavigationPath[];
    setNavPaths: React.Dispatch<React.SetStateAction<NavigationPath[]>>;
    navigationHistory: NavigationPath[];
    setNavigationHistory: React.Dispatch<React.SetStateAction<NavigationPath[]>>;
}

export const AppContext = createContext<IAppContext>({
    currentPage: Page.Home,
    setCurrentPage: () => {},
    currentUser: null,
    setCurrentUser: () => {},
    selectedCollege: null,
    setSelectedCollege: () => {},
    collegeData: { name: '', description: '', images: [], courses: [], location: ''},
    setCollegeData: () => {},
    navPoints: [],
    setNavPoints: () => {},
    navPaths: [],
    setNavPaths: () => {},
    navigationHistory: [],
    setNavigationHistory: () => {},
});
