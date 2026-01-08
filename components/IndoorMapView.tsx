import React from 'react';
import { NavigationPoint, NavigationPath } from '../types';

interface IndoorMapViewProps {
    points: NavigationPoint[];
    currentPath: NavigationPath | null;
    floor: number;
}

const IndoorMapView: React.FC<IndoorMapViewProps> = ({ points, currentPath, floor }) => {
    
    const startPoint = currentPath ? points.find(p => p.id === currentPath.startPointId) : null;
    const endPoint = currentPath ? points.find(p => p.id === currentPath.endPointId) : null;

    return (
        <div className="relative aspect-[4/3] w-full bg-white p-4 rounded-lg shadow-lg border-2 border-gray-200">
            <h3 className="absolute top-2 left-4 text-sm font-bold text-brand-dark">Floor Plan: {floor === 0 ? 'Ground Floor' : `${floor}${floor === 1 ? 'st' : 'nd'} Floor`}</h3>
            <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
                {/* A simple representation of a building floor */}
                <rect x="5" y="10" width="90" height="80" fill="#F7FAFC" stroke="#E2E8F0" strokeWidth="0.5" />
                
                {/* Render the current selected path */}
                {currentPath && (
                    <>
                        <path d={currentPath.svgPath} strokeWidth="1.5" stroke="#00529B" fill="none" vectorEffect="non-scaling-stroke" />
                        <path d={currentPath.svgPath} strokeWidth="0.5" stroke="#FFC107" fill="none" strokeDasharray="2 1" className="animate-marching-ants" vectorEffect="non-scaling-stroke" />
                    </>
                )}

                {/* Render points (rooms) */}
                {points.map(point => {
                    const isStart = point.id === startPoint?.id;
                    const isEnd = point.id === endPoint?.id;
                    const radius = isStart || isEnd ? 2 : 1.2;
                    const color = isStart ? '#00A4E4' : isEnd ? '#FFC107' : '#012A4A';

                    return (
                        <g key={point.id} transform={`translate(${point.indoorX}, ${point.indoorY})`}>
                            <circle cx="0" cy="0" r={radius} fill={color} vectorEffect="non-scaling-stroke"/>
                            <text x="3" y="0.5" fontSize="3" fill="#333" vectorEffect="non-scaling-stroke">{point.name}</text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

export default IndoorMapView;