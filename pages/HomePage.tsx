import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Page } from '../types';

// Fix: Use React.ReactElement instead of JSX.Element to avoid namespace error.
const FeatureCard: React.FC<{ icon: React.ReactElement; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
        <div className="flex justify-center items-center mb-4 text-brand-primary">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const HomePage: React.FC = () => {
    const { setCurrentPage } = useContext(AppContext);

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="text-center bg-white rounded-lg shadow-xl p-8 md:p-16 mb-12" style={{ backgroundImage: `url('https://picsum.photos/seed/campus/1200/400')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="bg-black bg-opacity-50 rounded-lg p-8">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">Welcome to AR Campus Navigator</h1>
                    <p className="text-lg md:text-xl text-brand-accent font-semibold mb-8">The future of campus exploration is here. Navigate with confidence.</p>
                    <button
                        onClick={() => setCurrentPage(Page.CollegeInfo)}
                        className="bg-brand-secondary hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-110"
                    >
                        Get Started
                    </button>
                </div>
            </section>

            {/* Features Section */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold text-center text-brand-dark mb-8">Our Features</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z" /></svg>}
                        title="College Discovery"
                        description="Search and explore detailed information about colleges, including courses, facilities, and image galleries."
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10h6" /></svg>}
                        title="Campus Mapping"
                        description="Visualize campus layouts with interactive maps. Find paths between key locations like departments, libraries, and canteens."
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                        title="Immersive AR Navigation"
                        description="Experience indoor navigation like never before. Follow real-time AR directions overlaid on your camera view to reach your destination."
                    />
                </div>
            </section>
        </div>
    );
};

export default HomePage;