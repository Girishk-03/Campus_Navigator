import React, { useState, useContext, useMemo, useEffect } from 'react';
import { College, NavigationPath, NavigationPoint } from '../types';
import { AppContext } from '../contexts/AppContext';
import { findShortestPath } from '../utils/pathfinding';
import ARView from '../components/ARView';
import IndoorMapView from '../components/IndoorMapView';

interface NavigationPageProps {
    college: College;
}

type NavigationMode = 'outdoor' | 'indoor';

const NavigationPage: React.FC<NavigationPageProps> = ({ college }) => {
    const { navPoints, navPaths, navigationHistory, setNavigationHistory } = useContext(AppContext);
    
    const [mode, setMode] = useState<NavigationMode>('outdoor');
    
    // Outdoor states
    const [outdoorStartPointId, setOutdoorStartPointId] = useState<string>('');
    const [outdoorEndPointId, setOutdoorEndPointId] = useState<string>('');

    // Indoor states
    const [selectedBuildingId, setSelectedBuildingId] = useState<string>('cse-ise-block');
    const [selectedFloor, setSelectedFloor] = useState<number>(0);
    const [startFloor, setStartFloor] = useState<number>(0);
    const [endFloor, setEndFloor] = useState<number>(0);
    const [indoorStartPointId, setIndoorStartPointId] = useState<string>('');
    const [indoorEndPointId, setIndoorEndPointId] = useState<string>('');
    
    // Shared states
    const [currentPath, setCurrentPath] = useState<NavigationPath | null>(null);
    const [showARView, setShowARView] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showHistory, setShowHistory] = useState(false);

    // Memoized data selectors
    const outdoorPoints = useMemo(() => navPoints.filter(p => !p.isIndoor), [navPoints]);
    const indoorPoints = useMemo(() => navPoints.filter(p => p.isIndoor), [navPoints]);
    
    const availableBuildings = useMemo(() => {
        const buildings = indoorPoints.reduce((acc, point) => {
            if (point.buildingId && !acc.some(b => b.id === point.buildingId)) {
                acc.push({ id: point.buildingId, name: point.buildingId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) });
            }
            return acc;
        }, [] as { id: string, name: string }[]);
        return buildings;
    }, [indoorPoints]);

    const availableFloors = useMemo(() => {
        const floors = new Set(indoorPoints.filter(p => p.buildingId === selectedBuildingId).map(p => p.floor).filter(f => f !== undefined));
        return Array.from(floors).sort((a, b) => a - b) as number[];
    }, [indoorPoints, selectedBuildingId]);

    const roomsOnStartFloor = useMemo(() => {
        return indoorPoints.filter(p => p.buildingId === selectedBuildingId && p.floor === startFloor);
    }, [indoorPoints, selectedBuildingId, startFloor]);

    const roomsOnEndFloor = useMemo(() => {
        return indoorPoints.filter(p => p.buildingId === selectedBuildingId && p.floor === endFloor);
    }, [indoorPoints, selectedBuildingId, endFloor]);

    const roomsOnFloor = useMemo(() => {
        return indoorPoints.filter(p => p.buildingId === selectedBuildingId && p.floor === selectedFloor);
    }, [indoorPoints, selectedBuildingId, selectedFloor]);
    
    // Effect to reset floor selection if building changes
    useEffect(() => {
        if (availableFloors.length > 0) {
            setSelectedFloor(availableFloors[0]);
            setStartFloor(availableFloors[0]);
            setEndFloor(availableFloors[0]);
        }
    }, [selectedBuildingId, availableFloors]);

    const handleTabChange = (newMode: NavigationMode) => {
        setMode(newMode);
        setCurrentPath(null);
        setError(null);
        setOutdoorStartPointId('');
        setOutdoorEndPointId('');
        setIndoorStartPointId('');
        setIndoorEndPointId('');
    };

    const handleFindPath = () => {
        const startPointId = mode === 'outdoor' ? outdoorStartPointId : indoorStartPointId;
        const endPointId = mode === 'outdoor' ? outdoorEndPointId : indoorEndPointId;

        if (!startPointId || !endPointId) {
            setError('Please select both a start and destination point.');
            return;
        }
        if (startPointId === endPointId) {
            setError('Start and destination points cannot be the same.');
            setCurrentPath(null);
            return;
        }
        
        setError(null);
        const path = findShortestPath(startPointId, endPointId, navPoints, navPaths);

        if (path) {
            setCurrentPath(path);
        } else {
            setCurrentPath(null);
            setError(`No path found. This might be because the points are disconnected or the path is one-way.`);
        }
    };

    const pathIsIndoor = useMemo(() => {
        if (!currentPath) return false;
        const startPoint = navPoints.find(p => p.id === currentPath.startPointId);
        const endPoint = navPoints.find(p => p.id === currentPath.endPointId);
        return startPoint?.isIndoor || endPoint?.isIndoor;
    }, [currentPath, navPoints]);

    const handleARComplete = (completedPath: NavigationPath) => {
        const newHistoryEntry = { ...completedPath, timestamp: Date.now() };
        setNavigationHistory(prev => {
            const filteredHistory = prev.filter(p => p.id !== newHistoryEntry.id);
            const updatedHistory = [newHistoryEntry, ...filteredHistory];
            return updatedHistory.slice(0, 5); // Keep last 5 entries
        });
    };

    const handleReloadPath = (path: NavigationPath) => {
        const startPoint = navPoints.find(p => p.id === path.startPointId);
        if (startPoint?.isIndoor) {
            handleTabChange('indoor');
            setSelectedBuildingId(startPoint.buildingId || 'cse-ise-block');
            setSelectedFloor(startPoint.floor ?? 0);
            setIndoorStartPointId(path.startPointId);
            setIndoorEndPointId(path.endPointId);
        } else {
            handleTabChange('outdoor');
            setOutdoorStartPointId(path.startPointId);
            setOutdoorEndPointId(path.endPointId);
        }
        setCurrentPath(path);
        setShowHistory(false);
    };

    if (showARView && currentPath) {
        return <ARView path={currentPath} onExit={() => setShowARView(false)} onComplete={handleARComplete} isIndoor={pathIsIndoor} />;
    }

    const renderOutdoorControls = () => (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-1">
                <label htmlFor="start-point-outdoor" className="text-sm font-medium text-gray-700 mb-1">Start Point</label>
                <select id="start-point-outdoor" value={outdoorStartPointId} onChange={e => {setOutdoorStartPointId(e.target.value); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg">
                    <option value="">Select a starting location</option>
                    {outdoorPoints.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
            </div>
            <div className="md:col-span-1">
                <label htmlFor="end-point-outdoor" className="text-sm font-medium text-gray-700 mb-1">Destination</label>
                <select id="end-point-outdoor" value={outdoorEndPointId} onChange={e => {setOutdoorEndPointId(e.target.value); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg">
                    <option value="">Select a destination</option>
                    {outdoorPoints.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
            </div>
            <button onClick={handleFindPath} className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-dark transition-colors">Find Path</button>
            <button onClick={() => setShowHistory(true)} className="bg-gray-200 text-brand-dark font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors">View History</button>
        </div>
    );

    const renderIndoorControls = () => (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="building-select" className="text-sm font-medium text-gray-700 mb-1">Building</label>
                    <select id="building-select" value={selectedBuildingId} onChange={e => setSelectedBuildingId(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg">
                        {availableBuildings.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="floor-select" className="text-sm font-medium text-gray-700 mb-1">View Floor (Map Display)</label>
                    <select id="floor-select" value={selectedFloor} onChange={e => setSelectedFloor(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-lg">
                        {availableFloors.map(f => <option key={f} value={f}>{f === 0 ? 'Ground Floor' : `${f} Floor`}</option>)}
                    </select>
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-1">
                    <label htmlFor="start-floor-indoor" className="text-sm font-medium text-gray-700 mb-1">Start Floor</label>
                    <select id="start-floor-indoor" value={startFloor} onChange={e => {setStartFloor(Number(e.target.value)); setIndoorStartPointId(''); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg mb-2">
                        {availableFloors.map(f => <option key={f} value={f}>{f === 0 ? 'Ground Floor' : `${f} Floor`}</option>)}
                    </select>
                    <label htmlFor="start-point-indoor" className="text-sm font-medium text-gray-700 mb-1">Start Room</label>
                    <select id="start-point-indoor" value={indoorStartPointId} onChange={e => {setIndoorStartPointId(e.target.value); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg">
                        <option value="">Select a starting room</option>
                        {roomsOnStartFloor.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
                <div className="md:col-span-1">
                    <label htmlFor="end-floor-indoor" className="text-sm font-medium text-gray-700 mb-1">End Floor</label>
                    <select id="end-floor-indoor" value={endFloor} onChange={e => {setEndFloor(Number(e.target.value)); setIndoorEndPointId(''); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg mb-2">
                        {availableFloors.map(f => <option key={f} value={f}>{f === 0 ? 'Ground Floor' : `${f} Floor`}</option>)}
                    </select>
                    <label htmlFor="end-point-indoor" className="text-sm font-medium text-gray-700 mb-1">End Room</label>
                    <select id="end-point-indoor" value={indoorEndPointId} onChange={e => {setIndoorEndPointId(e.target.value); setCurrentPath(null);}} className="w-full p-3 border border-gray-300 rounded-lg">
                        <option value="">Select a destination room</option>
                        {roomsOnEndFloor.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
                <button onClick={handleFindPath} className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-dark transition-colors">Find Path</button>
                <button onClick={() => setShowHistory(true)} className="bg-gray-200 text-brand-dark font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors">View History</button>
            </div>
        </div>
    );
    
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-brand-dark mb-4">Campus Navigation: {college.name}</h1>
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-6">
                        <button onClick={() => handleTabChange('outdoor')} className={`py-4 px-1 border-b-2 font-medium text-sm ${mode === 'outdoor' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            Outdoor Map
                        </button>
                        <button onClick={() => handleTabChange('indoor')} className={`py-4 px-1 border-b-2 font-medium text-sm ${mode === 'indoor' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            Indoor Navigation
                        </button>
                    </nav>
                </div>
                <div className="mt-6">
                    {mode === 'outdoor' ? renderOutdoorControls() : renderIndoorControls()}
                </div>
                 {error && <p className="text-red-600 mt-4 text-center font-semibold">{error}</p>}
            </div>

            {/* History Modal */}
            {showHistory && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 relative">
                        <button onClick={() => setShowHistory(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <h3 className="text-2xl font-bold text-brand-dark mb-4">Recent Routes</h3>
                        {navigationHistory.length > 0 ? (
                            <ul className="space-y-3 max-h-[60vh] overflow-y-auto">
                                {navigationHistory.map(path => {
                                    const start = navPoints.find(p => p.id === path.startPointId);
                                    const end = navPoints.find(p => p.id === path.endPointId);
                                    return (
                                        <li key={path.id + path.timestamp} className="p-4 bg-gray-50 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div>
                                                <p className="font-semibold text-brand-dark">{start?.name || 'Unknown'} to {end?.name || 'Unknown'}</p>
                                                <p className="text-sm text-gray-500">Completed: {new Date(path.timestamp!).toLocaleString()}</p>
                                            </div>
                                            <button onClick={() => handleReloadPath(path)} className="bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors flex-shrink-0">
                                                Reload Route
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <p className="text-gray-500 text-center py-8">Your completed AR navigation sessions will appear here.</p>
                        )}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold text-brand-dark mb-4">{mode === 'outdoor' ? 'Campus Map' : 'Indoor Floor Plan'}</h2>
                    {mode === 'outdoor' ? (
                        <div className="relative aspect-video w-full bg-green-50 rounded-lg overflow-hidden border-2 border-gray-200" style={{ backgroundImage: `url("/images/blueprint.jpg")`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
                            <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="w-full h-full opacity-80 mix-blend-color-burn">
                                {currentPath && currentPath.svgPath && (
                                    <>
                                      <path d={currentPath.svgPath} strokeWidth="1.2" stroke="#D32F2F" fill="none" vectorEffect="non-scaling-stroke" />
                                      <path d={currentPath.svgPath} strokeWidth="0.5" stroke="#FFC107" fill="none" strokeDasharray="2 1" className="animate-marching-ants" vectorEffect="non-scaling-stroke" />
                                    </>
                                )}
                                {outdoorPoints.map(point => (
                                    <circle key={point.id} cx={point.x} cy={point.y} r={point.id === outdoorStartPointId || point.id === outdoorEndPointId ? 1.5 : 0.8} fill={point.id === outdoorStartPointId ? '#00A4E4' : point.id === outdoorEndPointId ? '#FFC107' : '#012A4A'} />
                                ))}
                            </svg>
                        </div>
                    ) : (
                        <IndoorMapView points={roomsOnFloor} currentPath={currentPath} floor={selectedFloor} />
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold text-brand-dark mb-4">Route Details</h2>
                    {currentPath ? (
                        <div className="space-y-4">
                             <div className="text-center">
                                <button onClick={() => setShowARView(true)} className="w-full bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors flex items-center justify-center gap-2 animate-gentle-pulse">
                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    Start AR Navigation
                                </button>
                            </div>
                            <ol className="list-decimal list-inside space-y-2 max-h-[60vh] lg:max-h-96 overflow-y-auto p-1">
                                {currentPath.arSteps.map((step, index) => (
                                    <li key={index} className="p-2 bg-gray-50 rounded-md border-l-4 border-brand-secondary">
                                        <span className="font-semibold">{step.instruction}</span>
                                        <span className="text-sm text-gray-600 ml-2">({step.distance})</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10h6" /></svg>
                             <p>Select a mode, choose start and destination points, and click 'Find Path' to see your route.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NavigationPage;