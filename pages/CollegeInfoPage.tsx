import React, { useState, useContext, useCallback } from 'react';
import { getCollegeInfo, getCourseDetails } from '../services/geminiService';
import { College, Page, CourseDetails } from '../types';
import { AppContext } from '../contexts/AppContext';
import { AIT_COLLEGE_DATA } from '../constants';

const CollegeInfoPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('Acharya Institute of Technology');
    const [college, setCollege] = useState<College | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { setSelectedCollege, setCurrentPage } = useContext(AppContext);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
    const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null);
    const [courseDetailsLoading, setCourseDetailsLoading] = useState(false);

    const handleSearch = useCallback(async () => {
        if (!searchTerm) return;
        setLoading(true);
        setError(null);
        setCollege(null);
        setSelectedCourse(null);
        setCourseDetails(null);
        
        try {
            let data;
            // Always use hardcoded data for Acharya Institute to preserve images and navigation
            if (searchTerm.toLowerCase().includes('acharya')) {
                data = AIT_COLLEGE_DATA;
                console.log('✅ Using local data for Acharya Institute');
            } else {
                // Use Gemini API for other colleges
                console.log('🔍 Fetching data from Gemini API for:', searchTerm);
                data = await getCollegeInfo(searchTerm);
            }
            
            if (data) {
                setCollege(data);
            } else {
                setError("Could not find information for this college. Please check the college name and try again.");
            }
        } catch (e: any) {
            console.error("Search error:", e);
            
            // Check for specific error messages
            if (e.message && e.message.includes('401')) {
                setError("🔑 API Key Error (401): Your Gemini API key is invalid or expired. Please:\n1. Get a new key from https://aistudio.google.com/app/apikey\n2. Update GEMINI_API_KEY in .env.local\n3. Restart the server with 'npm run dev'");
            } else if (e.message && e.message.includes('not configured')) {
                setError("⚠️ API Key Not Configured: Please add your Gemini API key to the .env.local file. Get your key at https://aistudio.google.com/app/apikey");
            } else {
                setError(e.message || "Failed to fetch college information. Please verify your Gemini API key is set correctly in .env.local file.");
            }
        } finally {
            setLoading(false);
        }
    }, [searchTerm]);

    const handleNavigate = () => {
        if (college) {
            setSelectedCollege(college);
            setCurrentPage(Page.Navigation);
        }
    };

    const handleCourseClick = useCallback(async (courseName: string) => {
        if (!college) return;
        setSelectedCourse(courseName);
        setCourseDetailsLoading(true);
        setCourseDetails(null);
        try {
            const details = await getCourseDetails(courseName, college.name);
            setCourseDetails(details);
        } catch (e) {
            console.error("Failed to fetch course details", e);
        } finally {
            setCourseDetailsLoading(false);
        }
    }, [college]);
    
    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h1 className="text-2xl font-bold text-brand-dark mb-4">Find Your College</h1>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="e.g., Acharya Institute of Technology"
                        className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none"
                    />
                    <button
                        onClick={handleSearch}
                        disabled={loading}
                        className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-dark transition-colors disabled:bg-gray-400"
                    >
                        {loading ? 'Searching...' : 'Search'}
                    </button>
                </div>
            </div>

            {loading && <div className="text-center p-8"><p className="text-lg text-brand-primary">Loading college data...</p></div>}
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>}

            {college && (
                <div className="bg-white rounded-lg shadow-xl overflow-hidden animate-slide-in-up">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="p-6">
                            <h2 className="text-3xl font-extrabold text-brand-dark mb-2">{college.name}</h2>
                            <p className="text-md text-gray-500 mb-4">{college.location}</p>
                            <p className="text-gray-700 leading-relaxed mb-6">{college.description}</p>
                            
                            <h3 className="text-xl font-bold text-brand-dark mb-3">Courses Offered</h3>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {college.courses.map((course, index) => (
                                    <button 
                                        key={index} 
                                        onClick={() => handleCourseClick(course)}
                                        className="bg-brand-light text-brand-primary text-sm font-semibold px-3 py-1 rounded-full hover:bg-brand-secondary hover:text-white transition-colors">
                                        {course}
                                    </button>
                                ))}
                            </div>

                             <button
                                onClick={handleNavigate}
                                className="w-full bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors flex items-center justify-center gap-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                Explore Campus Navigation
                            </button>
                        </div>
                         <div className="p-6 grid grid-cols-1 gap-4 bg-gray-50">
                            {college.images.slice(0, 3).map((img, index) => (
                                <img 
                                    key={index} 
                                    src={img} 
                                    alt={`${college.name} view ${index + 1}`} 
                                    className="w-full h-40 object-cover rounded-lg shadow-md cursor-pointer transform hover:scale-105 transition-transform" 
                                    onClick={() => setSelectedImage(img)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Image Modal */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <img src={selectedImage} alt="Full screen view" className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl" />
                    <button className="absolute top-4 right-4 text-white text-3xl font-bold">&times;</button>
                </div>
            )}

            {/* Course Details Modal */}
            {selectedCourse && (
                 <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
                     <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full p-6 relative">
                        <button onClick={() => setSelectedCourse(null)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                         <h3 className="text-2xl font-bold text-brand-dark mb-4">{selectedCourse} Details</h3>
                         {courseDetailsLoading && <p>Loading details...</p>}
                         {!courseDetailsLoading && courseDetails && (
                            <div className="space-y-4 text-gray-700">
                                <div>
                                    <h4 className="font-semibold text-brand-primary">Overview</h4>
                                    <p>{courseDetails.description}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-brand-primary">Placements</h4>
                                    <p>{courseDetails.placements}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold text-brand-primary">Ranking & Accreditation</h4>
                                    <p>{courseDetails.ranking}</p>
                                </div>
                            </div>
                         )}
                         {!courseDetailsLoading && !courseDetails && <p>Could not load details for this course.</p>}
                     </div>
                 </div>
            )}
        </div>
    );
};

export default CollegeInfoPage;