// Fix: Create full content for types.ts to resolve module and type errors.
export enum Page {
    Home = 'HOME',
    CollegeInfo = 'COLLEGE_INFO',
    Navigation = 'NAVIGATION',
    Admin = 'ADMIN',
    Auth = 'AUTH',
}

export interface User {
    email: string;
    role: 'student' | 'admin';
}

export interface College {
    name: string;
    description: string;
    images: string[];
    courses: string[];
    location: string;
}

export interface CourseDetails {
    description: string;
    placements: string;
    ranking: string;
}

export interface NavigationPoint {
    id: string;
    name: string;
    x: number; // percentage for outdoor map
    y: number; // percentage for outdoor map
    lat?: number; // GPS latitude
    lon?: number; // GPS longitude
    isIndoor?: boolean;
    buildingId?: string;
    floor?: number;
    indoorX?: number; // percentage for indoor map
    indoorY?: number; // percentage for indoor map
}

export type ARStepDirection = 'forward' | 'left' | 'right' | 'up' | 'down' | 'destination'|'backwards';

export interface ARStep {
    instruction: string;
    direction: ARStepDirection;
    distance: string;
}

export interface NavigationPath {
    id: string;
    startPointId: string;
    endPointId: string;
    svgPath: string;
    arSteps: ARStep[];
    pathSequence?: string[];
    timestamp?: number;
}