import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { College, NavigationPoint, ARStep, NavigationPath, Page } from '../types';
import { isAdmin, logout } from '../services/authService';

const AdminPage: React.FC = () => {
    const { 
        collegeData, setCollegeData, 
        navPoints, setNavPoints, 
        navPaths, setNavPaths,
        currentUser,
        setCurrentUser,
        setCurrentPage
    } = useContext(AppContext);

    const [isAuthorized, setIsAuthorized] = useState(false);
    const [checkingAuth, setCheckingAuth] = useState(true);

    // Verify admin access on component mount
    useEffect(() => {
        const verifyAccess = () => {
            if (!currentUser || currentUser.role !== 'admin' || !isAdmin()) {
                // Unauthorized access attempt
                console.warn('Unauthorized admin access attempt');
                setCurrentUser(null);
                setCurrentPage(Page.Auth);
                return;
            }
            setIsAuthorized(true);
            setCheckingAuth(false);
        };

        verifyAccess();
    }, [currentUser, setCurrentUser, setCurrentPage]);

    const handleLogout = () => {
        logout();
        setCurrentUser(null);
        setCurrentPage(Page.Home);
    };

    // State for editing college data
    const [collegeFormData, setCollegeFormData] = useState<College>(collegeData);

    // State for adding a new navigation point
    const [newPoint, setNewPoint] = useState<Omit<NavigationPoint, 'id' | 'name'> & {id?: string, name?: string}>({ x: 50, y: 50 });

    // State for adding a new navigation path
    const [newPathStart, setNewPathStart] = useState<string>('');
    const [newPathEnd, setNewPathEnd] = useState<string>('');
    const [newPathSvg, setNewPathSvg] = useState<string>('');
    const [newPathArSteps, setNewPathArSteps] = useState<ARStep[]>([
        { instruction: '', direction: 'forward', distance: '' }
    ]);

    if (checkingAuth) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <svg className="animate-spin h-12 w-12 text-brand-primary mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-gray-600">Verifying admin access...</p>
                </div>
            </div>
        );
    }

    if (!isAuthorized) {
        return null; // Will be redirected
    }

    const handleCollegeInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCollegeFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCollegeArrayChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'images' | 'courses') => {
        const { value } = e.target;
        setCollegeFormData(prev => ({...prev, [field]: value.split(',').map(item => item.trim())}))
    }
    
    const handleCollegeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setCollegeData(collegeFormData);
        alert('College data updated successfully!');
    };

    const handleAddPoint = () => {
        if (!newPoint.id || !newPoint.name || newPoint.x === undefined || newPoint.y === undefined) {
            alert('Please fill all fields for the new point.');
            return;
        }
        if (navPoints.some(p => p.id === newPoint.id)) {
            alert('A point with this ID already exists.');
            return;
        }
        setNavPoints([...navPoints, newPoint as NavigationPoint]);
        setNewPoint({ x: 50, y: 50 });
        alert('Navigation point added!');
    };

    const handleArStepChange = (index: number, field: keyof ARStep, value: string) => {
        const updatedSteps = [...newPathArSteps];
        updatedSteps[index] = { ...updatedSteps[index], [field]: value };
        setNewPathArSteps(updatedSteps);
    };

    const addArStep = () => {
        setNewPathArSteps([...newPathArSteps, { instruction: '', direction: 'forward', distance: '' }]);
    };

    const removeArStep = (index: number) => {
        setNewPathArSteps(newPathArSteps.filter((_, i) => i !== index));
    };

    const handleAddPath = () => {
        if (!newPathStart || !newPathEnd || !newPathSvg) {
            alert('Please select start/end points and provide an SVG path.');
            return;
        }
        const newPath: NavigationPath = {
            id: `${newPathStart}-to-${newPathEnd}`,
            startPointId: newPathStart,
            endPointId: newPathEnd,
            svgPath: newPathSvg,
            arSteps: newPathArSteps,
        };
        setNavPaths([...navPaths, newPath]);
        alert('Navigation path added!');
        // Reset form
        setNewPathStart('');
        setNewPathEnd('');
        setNewPathSvg('');
        setNewPathArSteps([{ instruction: '', direction: 'forward', distance: '' }]);
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-in space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-brand-dark">Admin Panel</h1>
                <div className="flex items-center gap-4">
                    <div className="text-sm text-gray-600">
                        <span className="font-medium">Logged in as: </span>
                        <span className="text-brand-primary">{currentUser?.email}</span>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <div className="flex">
                    <svg className="h-5 w-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div>
                        <p className="text-sm text-yellow-700 font-medium">Secure Admin Area</p>
                        <p className="text-xs text-yellow-600 mt-1">Your session will expire after 1 hour of inactivity. All changes are saved immediately.</p>
                    </div>
                </div>
            </div>
            
            {/* College Details Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <form onSubmit={handleCollegeSubmit} className="space-y-6">
                    <h2 className="text-2xl font-semibold text-brand-dark border-b pb-2">College Details</h2>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">College Name</label>
                        <input type="text" name="name" id="name" value={collegeFormData.name} onChange={handleCollegeInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" id="description" rows={4} value={collegeFormData.description} onChange={handleCollegeInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
                    </div>
                    <div>
                        <label htmlFor="images" className="block text-sm font-medium text-gray-700">Image URLs (comma-separated)</label>
                        <input type="text" name="images" id="images" value={collegeFormData.images.join(', ')} onChange={(e) => handleCollegeArrayChange(e, 'images')} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"/>
                    </div>
                    <div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-dark">Save College Details</button>
                    </div>
                </form>
            </div>

            {/* Navigation Points Management */}
            <div className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                <h2 className="text-2xl font-semibold text-brand-dark border-b pb-2">Navigation Points</h2>
                <div className="max-h-48 overflow-y-auto p-2 border rounded-md">
                    <ul className="list-disc pl-5">
                        {navPoints.map(p => <li key={p.id}><strong>{p.name}</strong> (ID: {p.id}) at ({p.x}, {p.y})</li>)}
                    </ul>
                </div>
                <div className="space-y-4 p-4 border border-gray-200 rounded-md">
                    <h3 className="font-semibold text-lg">Add New Point</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Point ID (e.g., 'library')" value={newPoint.id || ''} onChange={e => setNewPoint({...newPoint, id: e.target.value})} className="px-3 py-2 border rounded-md" />
                        <input type="text" placeholder="Point Name (e.g., 'Main Library')" value={newPoint.name || ''} onChange={e => setNewPoint({...newPoint, name: e.target.value})} className="px-3 py-2 border rounded-md" />
                        <input type="number" placeholder="X Coordinate (%)" value={newPoint.x} onChange={e => setNewPoint({...newPoint, x: Number(e.target.value)})} className="px-3 py-2 border rounded-md" />
                        <input type="number" placeholder="Y Coordinate (%)" value={newPoint.y} onChange={e => setNewPoint({...newPoint, y: Number(e.target.value)})} className="px-3 py-2 border rounded-md" />
                    </div>
                    <button onClick={handleAddPoint} className="w-full py-2 px-4 rounded-md text-white bg-green-600 hover:bg-green-700">Add Point</button>
                </div>
            </div>

            {/* Navigation Paths Management */}
             <div className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                <h2 className="text-2xl font-semibold text-brand-dark border-b pb-2">Navigation Paths</h2>
                <div className="max-h-48 overflow-y-auto p-2 border rounded-md">
                    <ul className="list-disc pl-5">
                        {navPaths.map(p => <li key={p.id}>{p.id}</li>)}
                    </ul>
                </div>
                <div className="space-y-4 p-4 border border-gray-200 rounded-md">
                    <h3 className="font-semibold text-lg">Add New Path</h3>
                     <div className="grid md:grid-cols-2 gap-4">
                        <select value={newPathStart} onChange={e => setNewPathStart(e.target.value)} className="p-2 border rounded-md"><option value="">Select Start Point</option>{navPoints.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
                        <select value={newPathEnd} onChange={e => setNewPathEnd(e.target.value)} className="p-2 border rounded-md"><option value="">Select End Point</option>{navPoints.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
                    </div>
                    <textarea placeholder="SVG Path Data (e.g., 'M 10 10 L 20 20')" value={newPathSvg} onChange={e => setNewPathSvg(e.target.value)} className="w-full p-2 border rounded-md" rows={3}/>
                    
                    <h4 className="font-semibold">AR Steps</h4>
                    <div className="space-y-3">
                    {newPathArSteps.map((step, index) => (
                        <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-2 p-2 border rounded-md relative">
                            <input type="text" placeholder="Instruction" value={step.instruction} onChange={e => handleArStepChange(index, 'instruction', e.target.value)} className="md:col-span-2 px-2 py-1 border rounded" />
                            <select value={step.direction} onChange={e => handleArStepChange(index, 'direction', e.target.value)} className="px-2 py-1 border rounded">
                                <option value="forward">Forward</option><option value="left">Left</option><option value="right">Right</option><option value="up">Up</option><option value="down">Down</option><option value="destination">Destination</option>
                            </select>
                            <input type="text" placeholder="Distance (e.g., 50m)" value={step.distance} onChange={e => handleArStepChange(index, 'distance', e.target.value)} className="px-2 py-1 border rounded" />
                            {newPathArSteps.length > 1 && <button onClick={() => removeArStep(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">X</button>}
                        </div>
                    ))}
                    </div>
                    <button onClick={addArStep} className="text-sm text-blue-600 hover:underline">+ Add another step</button>
                    <button onClick={handleAddPath} className="w-full py-2 px-4 rounded-md text-white bg-green-600 hover:bg-green-700">Add Path</button>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;