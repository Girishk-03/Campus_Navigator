import { NavigationPath, NavigationPoint } from '../types';

/**
 * Finds the shortest path between two points using Dijkstra's algorithm.
 * Handles multi-floor navigation by detecting floor changes and routing through stairs.
 * @returns A new, combined NavigationPath object representing the shortest route, or null if no path is found.
 */
export const findShortestPath = (
    startPointId: string,
    endPointId: string,
    allPoints: NavigationPoint[],
    allPaths: NavigationPath[]
): NavigationPath | null => {
    const startPoint = allPoints.find(p => p.id === startPointId);
    const endPoint = allPoints.find(p => p.id === endPointId);

    if (!startPoint || !endPoint) {
        return null;
    }

    // Check if this is a multi-floor navigation
    const isMultiFloor = startPoint.isIndoor && endPoint.isIndoor && 
                         startPoint.buildingId === endPoint.buildingId &&
                         startPoint.floor !== endPoint.floor;

    if (isMultiFloor) {
        return findMultiFloorPath(startPointId, endPointId, allPoints, allPaths);
    }

    // Standard single-floor pathfinding
    return findSingleFloorPath(startPointId, endPointId, allPoints, allPaths);
};

/**
 * Handles multi-floor navigation by routing through stairs
 */
const findMultiFloorPath = (
    startPointId: string,
    endPointId: string,
    allPoints: NavigationPoint[],
    allPaths: NavigationPath[]
): NavigationPath | null => {
    const startPoint = allPoints.find(p => p.id === startPointId)!;
    const endPoint = allPoints.find(p => p.id === endPointId)!;
    
    const startFloor = startPoint.floor!;
    const endFloor = endPoint.floor!;
    const buildingId = startPoint.buildingId!;

    // Find stairs on start floor
    const stairsOnStartFloor = allPoints.find(p => 
        p.isIndoor && 
        p.buildingId === buildingId && 
        p.floor === startFloor && 
        p.name.toLowerCase().includes('stairs')
    );

    // Find stairs on end floor
    const stairsOnEndFloor = allPoints.find(p => 
        p.isIndoor && 
        p.buildingId === buildingId && 
        p.floor === endFloor && 
        p.name.toLowerCase().includes('stairs')
    );

    if (!stairsOnStartFloor || !stairsOnEndFloor) {
        console.error('Could not find stairs for multi-floor navigation');
        return null;
    }

    // Build the multi-floor path in segments:
    // 1. Start point -> Stairs on start floor
    // 2. Floor transition (stairs)
    // 3. Stairs on end floor -> End point

    const segment1 = findSingleFloorPath(startPointId, stairsOnStartFloor.id, allPoints, allPaths);
    const segment3 = findSingleFloorPath(stairsOnEndFloor.id, endPointId, allPoints, allPaths);

    if (!segment1 && startPointId !== stairsOnStartFloor.id) {
        console.error('Could not find path to stairs on start floor');
        return null;
    }

    if (!segment3 && stairsOnEndFloor.id !== endPointId) {
        console.error('Could not find path from stairs on end floor');
        return null;
    }

    // Combine all segments
    const combinedArSteps = [];
    const combinedSvgPath = [];
    const pathSequence = [];

    // Add segment 1 (start to stairs on start floor)
    if (segment1) {
        combinedArSteps.push(...segment1.arSteps.filter(step => step.direction !== 'destination'));
        combinedSvgPath.push(segment1.svgPath);
        pathSequence.push(...segment1.pathSequence!);
    } else {
        pathSequence.push(startPointId);
    }

    // Add floor transition instruction
    const floorDirection = endFloor > startFloor ? 'up' : 'down';
    const floorDifference = Math.abs(endFloor - startFloor);
    const floorName = endFloor === 0 ? 'Ground Floor' : `${endFloor}${getOrdinalSuffix(endFloor)} Floor`;
    
    combinedArSteps.push({
        instruction: `Take the stairs ${floorDirection} to ${floorName}`,
        direction: floorDirection,
        distance: `${floorDifference} floor${floorDifference > 1 ? 's' : ''}`
    });

    // Add segment 3 (stairs on end floor to destination)
    if (segment3) {
        combinedArSteps.push(...segment3.arSteps);
        combinedSvgPath.push(segment3.svgPath);
        if (segment3.pathSequence && segment3.pathSequence.length > 1) {
            pathSequence.push(...segment3.pathSequence.slice(1));
        }
    } else {
        pathSequence.push(endPointId);
        combinedArSteps.push({
            instruction: `You have arrived at ${endPoint.name}`,
            direction: 'destination',
            distance: '0m'
        });
    }

    return {
        id: `multi-floor-${startPointId}-to-${endPointId}`,
        startPointId,
        endPointId,
        svgPath: combinedSvgPath.join(' '),
        arSteps: combinedArSteps,
        pathSequence: pathSequence,
    };
};

/**
 * Standard single-floor pathfinding using Dijkstra's algorithm
 */
const findSingleFloorPath = (
    startPointId: string,
    endPointId: string,
    allPoints: NavigationPoint[],
    allPaths: NavigationPath[]
): NavigationPath | null => {
    const distances = new Map<string, number>();
    const predecessors = new Map<string, string | null>();
    const unvisited = new Set<string>();
    const allPointIds = allPoints.map(p => p.id);

    // 1. Initialize distances and the set of unvisited nodes
    for (const pointId of allPointIds) {
        distances.set(pointId, Infinity);
        predecessors.set(pointId, null);
        unvisited.add(pointId);
    }
    distances.set(startPointId, 0);

    // 2. Dijkstra's main loop
    while (unvisited.size > 0) {
        // Find the unvisited node with the smallest distance
        let closestNodeId: string | null = null;
        let minDistance = Infinity;
        for (const nodeId of unvisited) {
            const distance = distances.get(nodeId)!;
            if (distance < minDistance) {
                minDistance = distance;
                closestNodeId = nodeId;
            }
        }

        // If no reachable node is found, or we've found the destination, we can stop.
        if (closestNodeId === null || minDistance === Infinity) {
            break;
        }
        
        // If we've reached the end point, we have our path.
        if (closestNodeId === endPointId) {
             break;
        }

        unvisited.delete(closestNodeId);

        // For the current node, consider all its neighbors
        const outgoingPaths = allPaths.filter(path => path.startPointId === closestNodeId);

        for (const path of outgoingPaths) {
            const neighborId = path.endPointId;
            // Ensure the neighbor is part of the graph we're considering
            if (!unvisited.has(neighborId)) continue;
            
            const newDist = distances.get(closestNodeId)! + 1; // Each path segment has a weight of 1

            if (newDist < distances.get(neighborId)!) {
                distances.set(neighborId, newDist);
                predecessors.set(neighborId, closestNodeId);
            }
        }
    }

    // 3. Reconstruct the path sequence from end to start
    const pathSequence: string[] = [];
    let currentId: string | null = endPointId;
    while (currentId !== null) {
        pathSequence.unshift(currentId);
        currentId = predecessors.get(currentId) ?? null;
    }
    
    // If the path doesn't start with the startPointId, it's not a valid path.
    if (pathSequence.length < 2 || pathSequence[0] !== startPointId) {
        return null;
    }

    // 4. Combine the individual path segments into a single NavigationPath object
    const combinedSvgPath: string[] = [];
    const combinedArSteps = [];

    for (let i = 0; i < pathSequence.length - 1; i++) {
        const segmentStartId = pathSequence[i];
        const segmentEndId = pathSequence[i + 1];
        const segmentPath = allPaths.find(p => p.startPointId === segmentStartId && p.endPointId === segmentEndId);

        if (segmentPath) {
            combinedSvgPath.push(segmentPath.svgPath);
            combinedArSteps.push(...segmentPath.arSteps);
        } else {
            // This should not happen if the graph is consistent
            console.error(`Could not find path segment from ${segmentStartId} to ${segmentEndId}`);
            return null;
        }
    }

    // Remove the final "destination" step from all but the last segment to avoid repetition.
    const filteredArSteps = combinedArSteps.filter((step, index) => {
        if (step.direction === 'destination') {
            return index === combinedArSteps.length - 1;
        }
        return true;
    });

    return {
        id: `combined-${startPointId}-to-${endPointId}`,
        startPointId,
        endPointId,
        svgPath: combinedSvgPath.join(' '),
        arSteps: filteredArSteps,
        pathSequence: pathSequence,
    };
};

/**
 * Helper function to get ordinal suffix for floor numbers
 */
const getOrdinalSuffix = (num: number): string => {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
};