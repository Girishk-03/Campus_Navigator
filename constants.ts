
import { College, NavigationPath, NavigationPoint } from './types';

export const AIT_COLLEGE_DATA: College = {
    name: 'Acharya Institute of Technology',
    description: 'Acharya Institute of Technology (AIT) is a private co-educational engineering and management college in Bengaluru, India, affiliated with the Visvesvaraya Technological University (VTU) and accredited by the National Board of Accreditation (NBA). Established in 2000, it offers eleven undergraduate courses and eight postgraduate courses. AIT has a green campus with a multicultural environment.',
    images: [
        "/images/ait1.jpg",
        "/images/ait11.jpg",
        "/images/ait2.jpg",
        "/images/ait3.jpg",
        "/images/ait4.jpg",
        "/images/ait5.jpg",
        "/images/ait6.jpg",
        "/images/ait7.jpg",
        "/images/ait8.jpg",
        "/images/ait9.jpg",
        "/images/ait10.jpg",
        
       
        
    ],
    courses: [
        'Computer Science & Engineering',
        'Information Science & Engineering',
        'Electronics & Communication Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Aeronautical Engineering',
    ],
    location: 'Bengaluru, Karnataka',
};

// Base coordinates for mock GPS data
const BASE_LAT = 13.050000;
const BASE_LON = 77.500000;

// Data derived from user-provided blueprint: "/images/blueprint.jpg";
export const AIT_NAV_POINTS: NavigationPoint[] = [
    // Gates
    { id: 'gate-1-2', name: 'Entry Gate 01 & 02', x: 65, y: 95, lat: BASE_LAT - 0.0020, lon: BASE_LON + 0.0005 },
    { id: 'gate-3', name: 'Entry Gate 03', x: 90, y: 60, lat: BASE_LAT + 0.0000, lon: BASE_LON + 0.0025 },
    { id: 'gate-4', name: 'Entry Gate 04', x: 92, y: 45, lat: BASE_LAT + 0.0015, lon: BASE_LON + 0.0027 },
    { id: 'gate-5', name: 'Entry Gate 05', x: 88, y: 20, lat: BASE_LAT + 0.0040, lon: BASE_LON + 0.0023 },
    
    // Key Labeled Points
    { id: 'admissions-06', name: 'CPRD Block (06)', x: 68, y: 48, lat: BASE_LAT + 0.0012, lon: BASE_LON + 0.0008 },
    { id: 'point-24', name: 'Cricket Ground (24)', x: 35, y: 55, lat: BASE_LAT + 0.0005, lon: BASE_LON - 0.0025 },
    
    // Numbered Points
    { id: 'car-parking', name: 'Car Parking ', x: 89, y: 48, lat: BASE_LAT + 0.0012, lon: BASE_LON + 0.0024 },
    { id: 'admission', name: 'Admission block', x: 84, y: 52, lat: BASE_LAT + 0.0008, lon: BASE_LON + 0.0019 },
    { id: 'bike-parking', name: 'Bike Parking', x: 85, y: 60, lat: BASE_LAT + 0.0000, lon: BASE_LON + 0.0020 },
    { id: 'ana-block', name: 'ANA block', x: 88, y: 68, lat: BASE_LAT - 0.0008, lon: BASE_LON + 0.0023 },
    { id: 'cse-block', name: 'CSE/ISE Block', x: 70, y: 65, lat: BASE_LAT - 0.0005, lon: BASE_LON + 0.0010 },
    { id: 'aigs', name: 'AIGS Block', x:  72, y: 72, lat: BASE_LAT - 0.0012, lon: BASE_LON + 0.0012 },
    { id: 'polytechnic', name: 'Acharya Polytechnic Block', x: 68, y: 78, lat: BASE_LAT - 0.0018, lon: BASE_LON + 0.0008 },
    { id: 'Mech', name: 'Mechanical/AI & ML/Aeronautical Block', x: 66, y: 64, lat: BASE_LAT - 0.0004, lon: BASE_LON + 0.0006 },
    { id: 'architect', name: 'Architecture Block', x: 55, y: 72, lat: BASE_LAT - 0.0012, lon: BASE_LON - 0.0005 },
    { id: 'cube-cafe', name: 'Cube Cafe', x: 52, y: 82, lat: BASE_LAT - 0.0022, lon: BASE_LON - 0.0008 },
    { id: 'atm', name: 'ATM', x: 48, y: 80, lat: BASE_LAT - 0.0020, lon: BASE_LON - 0.0012 },
    { id: 'ece', name: 'ECE/EEE Block', x: 45, y: 75, lat: BASE_LAT - 0.0015, lon: BASE_LON - 0.0015 },
    { id: 'library', name: 'Central Library', x: 50, y: 65, lat: BASE_LAT - 0.0005, lon: BASE_LON - 0.0010 },
    { id: 'nescafe', name: 'NesCafe', x: 54, y: 66, lat: BASE_LAT - 0.0006, lon: BASE_LON - 0.0006 },
    { id: 'banana', name: 'Banana kick', x: 52, y: 60, lat: BASE_LAT + 0.0000, lon: BASE_LON - 0.0008 },
    { id: 'BBC', name: 'BB Court', x: 60, y: 58, lat: BASE_LAT + 0.0002, lon: BASE_LON + 0.0000 },
    { id: 'ViewP', name: 'View point', x: 42, y: 70, lat: BASE_LAT - 0.0010, lon: BASE_LON - 0.0018 },
    { id: 'Aihs', name: 'Acharya institute of health sciences', x: 30, y: 80, lat: BASE_LAT - 0.0020, lon: BASE_LON - 0.0030 },
    { id: 'pharmacy', name: 'Pharmacy block', x: 34, y: 75, lat: BASE_LAT - 0.0015, lon: BASE_LON - 0.0026 },
    { id: 'sattvam', name: 'Sattvam life science', x: 32, y: 68, lat: BASE_LAT - 0.0008, lon: BASE_LON - 0.0028 },
    { id: 'Nursing', name: 'Smt.Nagarathnamma School of Nursing', x: 20, y: 92, lat: BASE_LAT - 0.0032, lon: BASE_LON - 0.0040 },
    //{ id: 'point-30', name: 'School of Nursing', x: 22, y: 88, lat: BASE_LAT - 0.0028, lon: BASE_LON - 0.0038 },
    { id: 'Hostel', name: 'Acharya Hostel', x: 25, y: 85, lat: BASE_LAT - 0.0025, lon: BASE_LON - 0.0035 },
    { id: 'physiotheraphy', name: 'physiotheraphy block', x: 78, y: 22, lat: BASE_LAT + 0.0038, lon: BASE_LON + 0.0013 },
    //{ //id: 'point-35', name: 'Point 35', x: 80, y: 25, lat: BASE_LAT + 0.0035, lon: BASE_LON + 0.0015 },
    { id: 'gate-6', name: 'Gate 6 way', x: 75, y: 26, lat: BASE_LAT + 0.0034, lon: BASE_LON + 0.0010 },
    { id: 'wtp', name: 'WaterTreatment Plant', x: 30, y: 35, lat: BASE_LAT + 0.0025, lon: BASE_LON - 0.0030 },
    { id: 'Alake', name: 'Acharya Lake', x: 38, y: 40, lat: BASE_LAT + 0.0020, lon: BASE_LON - 0.0022 },
    { id: 'Aforest', name: 'Acharya Forest', x: 18, y: 45, lat: BASE_LAT + 0.0015, lon: BASE_LON - 0.0042 },

    // Indoor Points - CSE/ISE Block (No lat/lon needed)
    // Ground Floor
    { id: 'cse-ise-lobby', name: 'CSE/ISE Lobby', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 50, indoorY: 85 },
    { id: 'cse-lab-g', name: 'ISE Lab Ground Floor', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 70, indoorY: 60 },
    { id: 'ise-lab-g01', name: 'ISE Lab G01', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 70, indoorY: 40 },
    { id: 'cse-seminar-g', name: 'ISE Seminar Hall', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 70, indoorY: 60 },
    { id: '5th-sem-b', name: '5th Sem B Classroom', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 60, indoorY: 62 },
    { id: 'stairs-ground', name: 'Stairs (Ground Floor)', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 60, indoorY: 62 },
    { id: 'ise-hod-office', name: 'ISE HOD OFFICE', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 0, indoorX: 60, indoorY: 62 },


    // 1st Floor
     { id: 'stairs-first', name: 'Stairs (First Floor)', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 60, indoorY: 62 },
    { id: 'ise-lab-101', name: 'ISE Lab 101', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 70, indoorY: 40 },
    { id: 'ise-staff-room', name: 'ISE Staff Room', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 40, indoorY: 70 },
    { id: '3rd-sem-a', name: '3rd Sem A Classroom', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 55, indoorY: 60 },
    { id: '3rd-sem-b', name: '3rd Sem B Classroom', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 60, indoorY: 62 },
    { id: '3rd-sem-c', name: '3rd Sem C Classroom', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 1, indoorX: 55, indoorY: 60 },



    // 2nd Floor
     { id: 'stairs-second', name: 'Stairs (Second Floor)', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 2, indoorX: 60, indoorY: 62 },
 
      { id: '5th-sem-a', name: '5th Sem A Classroom', x: 55, y: 72, isIndoor: true, buildingId: 'cse-ise-block', floor: 2, indoorX: 55, indoorY: 60 },
    

];

export const AIT_NAV_PATHS: NavigationPath[] = [
    // Outdoor Paths
    { id: 'p-g4-p1', startPointId: 'gate-4', endPointId: 'car-parking', svgPath: 'M 92 45 L 89 48', arSteps: [{ instruction: 'Enter Gate 4 and walk left near gate 4 is car parking', direction: 'left', distance: '5m' },{ instruction: 'Arrived at car parking ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g3-p3', startPointId: 'gate-3', endPointId: 'bike-parking', svgPath: 'M 90 60 L 85 60', arSteps: [{ instruction: 'Enter Gate 3 and walk right side is the bike parking', direction: 'right', distance: '5m' },{ instruction: 'Arrived at bike parking ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g12-p15', startPointId: 'gate-1-2', endPointId: 'cube-cafe', svgPath: 'M 65 95 L 52 82', arSteps: [{ instruction: 'Enter Gate 2 and move forward and in left side is the Cube Cafe', direction: 'forward', distance: '5m' }] },
    { id: 'p-g12-p10', startPointId: 'gate-1-2', endPointId: 'cse-block', svgPath: 'M 65 95 L 68 78', arSteps: [{ instruction: 'Enter Gate 1 and move forward  ', direction: 'forward', distance: '100m' },{ instruction: 'At the oppsite to the ANA Block take left  ', direction: 'left', distance: '10m' },{ instruction: 'There is CSE block in the left side and opposite to main Auditoruim  ', direction: 'left', distance: '10m' }] },

    { id: 'p-g12-p12', startPointId: 'gate-1-2', endPointId: 'polytechnic', svgPath: 'M 65 95 L 68 78', arSteps: [{ instruction: 'Enter Gate 1 and move forward and the first left building is the polytechnic block ', direction: 'forward', distance: '10m' }] },
    { id: 'p-p1-p2', startPointId: 'car-parking', endPointId: 'admission', svgPath: 'M 89 48 L 84 52', arSteps: [{ instruction: 'Move forward from car parking slot', direction: 'forward', distance: '5m' },{ instruction: 'come at the centre of the gate 3 or 4', direction: 'forward', distance: '3m' },{ instruction: 'the right side building near entrance is the admission block', direction: 'right', distance: '2m' },{ instruction: 'Arrived at admission block ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g4-p10', startPointId: 'gate-4', endPointId: 'cse-block', svgPath: 'M 92 45 L 89 48', arSteps: [{ instruction: 'Enter Gate 4 and walk ahead.', direction: 'forward', distance: '5m' },{ instruction: ' move forward ana block or main auditoruim', direction: 'forward', distance: '30m' },{ instruction: 'Take right near main auditoruim or opposite to ANA block', direction: 'right', distance: '10m' },{ instruction: 'The left building that is opposite to main auditoruim is CSE BLOCK', direction: 'left', distance: '2m' },{ instruction: 'Arrived at cse-ise block ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g3-p10', startPointId: 'gate-3', endPointId: 'cse-block', svgPath: 'M 90 60 L 85 60', arSteps: [{ instruction: 'Enter Gate 3 and walk straight and take left', direction: 'forward', distance: '20m' },{ instruction: 'After walking left and move forward upto ana block or main auditoruim', direction: 'forward', distance: '30m' },{ instruction: 'Take right near main auditoruim or opposite to ANA block', direction: 'right', distance: '10m' },{ instruction: 'The left building that is opposite to main auditoruim is CSE BLOCK', direction: 'left', distance: '2m' },{ instruction: 'Arrived at cse-ise block ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g12-p13', startPointId: 'gate-1-2', endPointId: 'Mech', svgPath: 'M 65 95 L 52 82', arSteps: [{ instruction: 'Go Straight and walk forward ', direction: 'forward', distance: '120m' },{ instruction: 'Take left path near bca or bba block', direction: 'left', distance: '10m' },{ instruction: 'Move foward on the path way', direction: 'forward', distance: '2m' },{ instruction: 'the left side building is the mechanical block ', direction: 'left', distance: '0m' },{ instruction: 'Arrived at mechanical-aeronautical block ', direction: 'destination', distance: '0m' }] },
    { id: 'p-g12-p15', startPointId: 'gate-1-2', endPointId: 'polytechic', svgPath: 'M 65 95 L 52 82', arSteps: [{ instruction: 'Go Straight and walk forward ', direction: 'forward', distance: '50m' },{ instruction: 'Take right side first building from the gate is polytechnic block', direction: 'right', distance: '10m' },{ instruction: 'Arrived at polytechnic block ', direction: 'destination', distance: '0m' }] },
    //{ id: 'p-g12-p12', startPointId: 'gate-1-2', endPointId: 'point-10', svgPath: 'M 65 95 L 68 78', arSteps: [{ instruction: 'Enter Gate 1/2 and take the right path.', direction: 'right', distance: '90m' }] },
    { id: 'p-p1-p10', startPointId: 'car-parking', endPointId: 'cse-block', svgPath: 'M 89 48 L 84 52', arSteps: [{ instruction: 'Follow the road from the car parking and move forward', direction: 'forward', distance: '40m' } ,{ instruction: 'Take left path near main auditoriam', direction: 'left', distance: '10m' },{ instruction: 'The left building that is opposite to main auditoruim is CSE BLOCK', direction: 'left', distance: '2m' },{ instruction: 'Arrived at cse-ise block ', direction: 'destination', distance: '0m' }] },
    //{ id: 'p-g12-p12', startPointId: 'gate-1-2', endPointId: 'point-10', svgPath: 'M 65 95 L 68 78', arSteps: [{ instruction: 'Enter Gate 1/2 and take the right path.', direction: 'right', distance: '90m' }] },
    { id: 'p-p2-p3', startPointId: 'car-parking', endPointId: 'bike-parking', svgPath: 'M 84 52 L 85 60', arSteps: [{ instruction: 'Continue along the main road.', direction: 'forward', distance: '10m' },{ instruction: 'the left side is the bike parking slot', direction: 'left', distance: '10m' },{ instruction: 'Arrived at bike parking ', direction: 'destination', distance: '0m' }] },
    { id: 'p-p2-adm', startPointId: 'car-parking', endPointId: 'admissions-06', svgPath: 'M 84 52 C 78 50, 72 49, 68 48', arSteps: [{ instruction: 'continue along the main road and move forward ', direction: 'forward', distance: '100m' },{ instruction: 'Take left near main auditorium or opposite of the ana block', direction: 'left', distance: '100m' },{ instruction: 'Move forward upto oya ', direction: 'forward', distance: '100m' },{ instruction: 'the left side building is the cprd block  that is opposite to oya', direction: 'left', distance: '10m' },{ instruction: 'Arrived at cprd block ', direction: 'destination', distance: '0m' }] },
    { id: 'p-p12-p11', startPointId: 'polytechnic', endPointId: 'aigs', svgPath: 'M 68 78 L 72 72', arSteps: [{ instruction: 'Follow the path.', direction: 'forward', distance: '35m' }] },
    { id: 'p-p11-p10', startPointId: 'aigs', endPointId: 'cse-block', svgPath: 'M 72 72 L 70 65', arSteps: [{ instruction: 'Continue straight.', direction: 'forward', distance: '40m' }] },
    { id: 'p-p10-p13', startPointId: 'cse-block', endPointId: 'Mech', svgPath: 'M 70 65 L 66 64', arSteps: [{ instruction: 'Take the left fork.', direction: 'left', distance: '25m' }] },
    { id: 'p-p13-adm', startPointId: 'Mech', endPointId: 'admissions-06', svgPath: 'M 66 64 L 68 48', arSteps: [{ instruction: 'Walk towards the Admissions Block.', direction: 'forward', distance: '80m' }] },
    { id: 'p-p12-p14', startPointId: 'polytechnic', endPointId: 'architect', svgPath: 'M 68 78 L 55 72', arSteps: [{ instruction: 'Turn left at the junction.', direction: 'left', distance: '70m' }] },
    { id: 'p-p14-p17', startPointId: 'architect', endPointId: 'ece', svgPath: 'M 55 72 L 45 75', arSteps: [{ instruction: 'Follow the road around the building.', direction: 'forward', distance: '60m' }] },
    { id: 'p-p17-p25', startPointId: 'ece', endPointId: 'ViewP', svgPath: 'M 45 75 L 42 70', arSteps: [{ instruction: 'Continue on the path.', direction: 'forward', distance: '30m' }] },
    { id: 'p-p25-p28', startPointId: 'ViewP', endPointId: 'sattvam', svgPath: 'M 42 70 L 32 68', arSteps: [{ instruction: 'Walk towards the cricket ground.', direction: 'forward', distance: '55m' }] },
    //{ id: 'p-p28-p24', startPointId: 'point-28', endPointId: 'point-24', svgPath: 'M 32 68 L 35 55', arSteps: [{ instruction: 'You have reached the Cricket Ground.', direction: 'destination', distance: '0m' }] },
    { id: 'p-p14-p19', startPointId: 'architect', endPointId: 'nescafe', svgPath: 'M 55 72 L 54 66', arSteps: [{ instruction: 'Take the path right.', direction: 'right', distance: '40m' }] },
    { id: 'p-p19-p18', startPointId: 'nescafe', endPointId: 'library', svgPath: 'M 54 66 L 50 65', arSteps: [{ instruction: 'Walk straight.', direction: 'forward', distance: '20m' }] },
    { id: 'p-p18-p20', startPointId: 'library', endPointId: 'banana', svgPath: 'M 50 65 L 52 60', arSteps: [{ instruction: 'Continue on the path.', direction: 'forward', distance: '30m' }] },
    { id: 'p-p20-p21', startPointId: 'banana', endPointId: 'BBC', svgPath: 'M 52 60 L 60 58', arSteps: [{ instruction: 'Walk towards the Admissions block area.', direction: 'forward', distance: '45m' }] },
    { id: 'p-p21-adm', startPointId: 'BBC', endPointId: 'admissions-06', svgPath: 'M 60 58 L 68 48', arSteps: [{ instruction: 'The Admissions block is ahead.', direction: 'forward', distance: '60m' }] },
    { id: 'p-p14-p27', startPointId: 'architect', endPointId: 'pharmacy', svgPath: 'M 55 72 C 45 73, 38 74, 34 75', arSteps: [{ instruction: 'Take the main road left.', direction: 'left', distance: '120m' }] },
    { id: 'p-p27-p26', startPointId: 'pharmacy', endPointId: 'Aihs', svgPath: 'M 34 75 L 30 80', arSteps: [{ instruction: 'Continue on the main road.', direction: 'forward', distance: '40m' }] },
    { id: 'p-p15-p16', startPointId: 'cube-cafe', endPointId: 'atm', svgPath: 'M 52 82 L 48 80', arSteps: [{ instruction: 'Follow the campus road.', direction: 'forward', distance: '30m' }] },
    { id: 'p-g3-p4', startPointId: 'gate-3', endPointId: 'ana-block', svgPath: 'M 52 82 L 48 80', arSteps: [{ instruction: 'Follow the campus road.', direction: 'forward', distance: '30m' }] },

    // Reverse Paths
    { id: 'p-p1-g4', startPointId: 'car-parking', endPointId: 'gate-4', svgPath: 'M 89 48 L 92 45', arSteps: [{ instruction: 'Walk towards Gate 4 to exit.', direction: 'forward', distance: '20m' }] },
    { id: 'p-p3-g3', startPointId: 'bike-parking', endPointId: 'gate-3', svgPath: 'M 85 60 L 90 60', arSteps: [{ instruction: 'Walk towards Gate 3 to exit.', direction: 'forward', distance: '30m' }] },
    { id: 'p-p15-g12', startPointId: 'cube-cafe', endPointId: 'gate-1-2', svgPath: 'M 52 82 L 65 95', arSteps: [{ instruction: 'Follow the path to Gate 1/2.', direction: 'forward', distance: '80m' }] },
    { id: 'p-p12-g12', startPointId: 'polytechnic', endPointId: 'gate-1-2', svgPath: 'M 68 78 L 65 95', arSteps: [{ instruction: 'Follow the path to Gate 1/2.', direction: 'forward', distance: '90m' }] },
    { id: 'p-p2-p1', startPointId: 'admission', endPointId: 'car-parking', svgPath: 'M 84 52 L 89 48', arSteps: [{ instruction: 'Follow the road.', direction: 'forward', distance: '40m' }] },
    { id: 'p-adm-p2', startPointId: 'admissions-06', endPointId: 'admission', svgPath: 'M 68 48 C 72 49, 78 50, 84 52', arSteps: [{ instruction: 'Take the main road.', direction: 'forward', distance: '100m' }] },
    { id: 'p-p14-p12', startPointId: 'architect', endPointId: 'polytechnic', svgPath: 'M 55 72 L 68 78', arSteps: [{ instruction: 'Turn right at the junction.', direction: 'right', distance: '70m' }] },
    
    // Outdoor-to-Indoor Bridge Path
    { id: 'p-p14-csedept', startPointId: 'point-14', endPointId: 'cse-ise-lobby', svgPath: '', arSteps: [{ instruction: 'Enter the CSE/ISE Block main entrance.', direction: 'forward', distance: '10m' }] },

//    export const AIT_NAV_PATHS: NavigationPath[] = [
    // ... existing paths ...
    
    // Path FROM existing point TO new point
    //lobby to lab)gf)
    {
        id: 'p-lobby-to-lab',
        startPointId: 'cse-ise-lobby',        
        endPointId: 'cse-lab-g',
        svgPath: 'M 50 65 L 45 50',
        arSteps: [
            { 
                instruction: 'Move forward from the cse lobby.', 
                direction: 'forward', 
                distance: '10m' 
            },
            { 
                instruction: 'there is a stairs in left and go down using stairs. ', 
                direction: 'downwards', 
                distance: '3m' 
            },
            { 
                instruction: 'Go backwards at the seminar hall and the lab is there.', 
                direction: 'backwards', 
                distance: '3m' 
            },
            { 
                instruction: 'Arrived at the ise ground floor labs.', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },
    
    //from lobby to seminar hall
    {
        id: 'p-lobby-to-seminar',
        startPointId: 'cse-ise-lobby',
        endPointId: 'cse-seminar-g',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'Go straight by climbing stairs in the entrance of block', 
                direction: 'forward', 
                distance: '10m' 
            },
            { 
                instruction: 'then go to ground floor by using stairs near first floor labs', 
                direction: 'downwards', 
                distance: '3m' 
            },
            { 
                instruction: 'After arriving to the ground floor the centre area is the seminar hall', 
                direction: 'left', 
                distance: '0m' 
            },
             { 
                instruction: 'Then you arrived to the seminar hall', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },

    //from lobby to stairs (ground floor)
    {
        id: 'p-lobby-to-stairs-ground',
        startPointId: 'cse-ise-lobby',
        endPointId: 'stairs-ground',
        svgPath: 'M 50 85 L 60 62',
        arSteps: [
            { 
                instruction: 'Move forward from the CSE lobby towards the stairs', 
                direction: 'forward', 
                distance: '15m' 
            },
            { 
                instruction: 'You have arrived at the stairs', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },

    //from lobby to hod room
     {
        id: 'p-lobby-to-hod',
        startPointId: 'cse-ise-lobby',
        endPointId: 'ise-hod-office',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'Near the entrance of block move left side ', 
                direction: 'left', 
                distance: '10m' 
            },
            { 
                instruction: 'then there is a hod office on right side', 
                direction: 'right', 
                distance: '3m' 
            },
           
             { 
                instruction: 'Then you arrived to the Hod office', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },


    //from lobby to 5th sem b
     {
        id: 'p-lobby-to-5thB',
        startPointId: 'cse-ise-lobby',
        endPointId: '5th-sem-b',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'Go straight by climbing stairs in the entrance of block', 
                direction: 'forward', 
                distance: '10m' 
            },
            { 
                instruction: 'then go to ground floor by using stairs near first floor labs', 
                direction: 'downwards', 
                distance: '3m' 
            },
            { 
                instruction: 'After arriving to the ground floor and go left ', 
                direction: 'left', 
                distance: '3m' 
            },
             { 
                instruction: 'Move forward there is a 5th sem b classroom ', 
                direction: 'forward', 
                distance: '10m' 
            },
             { 
                instruction: 'Then you arrived to the 5th sem b classroom', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },

    //for first floor paths
    //from stairs to staff room
     {
        id: 'p-stairs-first-to-staffroom',
        startPointId: 'stairs-first',
        endPointId: 'ise-staff-room',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
           
            { 
                instruction: 'after climbing stairs then walk straight and there is a staff room on right corner side', 
                direction: 'right', 
                distance: '5m' 
            },
             { 
                instruction: 'Then you arrived to staff room', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },


    //from stairs(1) to 3rd sem a
     {
        id: 'p-stairs-first-to-3rdA',
        startPointId: 'stairs-first',
        endPointId: '3rd-sem-a',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'there is two ways climb stairs near left side of entrance of the block only.', 
                direction: 'left', 
                distance: '10m' 
            },
         
             { 
                instruction: 'After that move to right side and there is two classrooms faced opposite', 
                direction: 'right', 
                distance: '5m' 
            },
            { 
                instruction: 'The left side classroom is 3rd sem a classroom that is opposite to 3rd sem b', 
                direction: 'left', 
                distance: '3m' 
            },
             { 
                instruction: 'then you arrived to 3rd sem a classroom', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },

        //from stairs(1) to 3rd sem b
     {
        id: 'p-stairs-first-to-3rdB',
        startPointId: 'stairs-first',
        endPointId: '3rd-sem-b',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'there is two ways climb stairs near left side of entrance of the block only.', 
                direction: 'left', 
                distance: '10m' 
            },
         
             { 
                instruction: 'After that move to right side and there is two classrooms faced opposite', 
                direction: 'right', 
                distance: '5m' 
            },
            { 
                instruction: 'The right side classroom is 3rd sem b classroom that is opposite to 3rd sem a', 
                direction: 'right', 
                distance: '3m' 
            },
             { 
                instruction: 'then you arrived to 3rd sem b classroom', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    }
    ,
        //from stairs(1) to 3rd sem c
     {
        id: 'p-stairs-first-to-3rdC',
        startPointId: 'stairs-first',
        endPointId: '3rd-sem-c',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'Move forward by entering to the block using lobby', 
                direction: 'forward', 
                distance: '10m' 
            },
         
            
            { 
                instruction: 'The right side is the 3rd sem c classroom near girls washroom', 
                direction: 'right', 
                distance: '3m' 
            },
             { 
                instruction: 'then you arrived to 3rd sem c classroom', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },
        //from stairs(1) to lab(first floor)
     {
        id: 'p-stairs-first-to-Lab(1)',
        startPointId: 'stairs-first',
        endPointId: 'ise-lab-101',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'Move straight by entering the entrance of block using looby', 
                direction: 'forward', 
                distance: '10m' 
            },
         
             { 
                instruction: 'Near the stairs and right side the first floor labs', 
                direction: 'right', 
                distance: '5m' 
            },
           
             { 
                instruction: 'then you arrived to first floor ise labs', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },

    //for second floor
    {
        id: 'p-stairs-second-to-5thA',
        startPointId: 'stairs-second',
        endPointId: '5th-sem-a',
        svgPath: 'M 45 50 L 50 65',
        arSteps: [
            { 
                instruction: 'After climbing the first floor and second dtairs move right', 
                direction: 'right', 
                distance: '10m' 
            },
         
             { 
                instruction: 'Move forward', 
                direction: 'right', 
                distance: '10m' 
            },
           
             { 
                instruction: 'the classroom beside the boys washroom is the 5th sem a classroom', 
                direction: 'forward', 
                distance: '3m' 
            },
            { 
                instruction: 'then you arrived to 5th sem A classroom', 
                direction: 'destination', 
                distance: '0m' 
            }
        ]
    },
        



];