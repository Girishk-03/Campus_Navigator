# Multi-Floor Navigation Guide

## Overview
The AR Campus Navigator now supports multi-floor navigation! Users can navigate between different floors within the same building (e.g., from a classroom on the 2nd floor to the HOD office on the ground floor).

## How It Works

### 1. **Floor Detection**
When a user selects a start point and end point:
- The system checks if both points are indoors
- It verifies if they're in the same building
- It detects if they're on different floors

### 2. **Path Generation**
For multi-floor navigation, the system creates a path in three segments:

**Segment 1:** Start Point → Stairs (on start floor)
- Navigate from your current location to the nearest stairs

**Segment 2:** Floor Transition
- Take the stairs up or down to reach the destination floor
- The system calculates the number of floors to traverse

**Segment 3:** Stairs (on destination floor) → End Point
- Navigate from the stairs to your final destination

### 3. **AR Instructions**
The AR view provides clear step-by-step instructions including:
- Regular navigation directions (forward, left, right)
- **Floor transition instructions** with special icons:
  - ⬆️ "Take the stairs up to [Floor Name]"
  - ⬇️ "Take the stairs down to [Floor Name]"
- Distance information for each step

## User Interface Updates

### Indoor Navigation Controls
The interface now includes:

1. **Building Selection** - Choose your building
2. **View Floor** - Select which floor map to display
3. **Start Floor** - Select the floor where you're starting
4. **Start Room** - Choose your starting room (filtered by start floor)
5. **End Floor** - Select the floor of your destination
6. **End Room** - Choose your destination room (filtered by end floor)

### Example Usage

**Scenario:** Navigate from 5th Sem A Classroom (2nd Floor) to ISE HOD Office (Ground Floor)

1. Select Building: "CSE/ISE Block"
2. Select Start Floor: "2 Floor"
3. Select Start Room: "5th Sem A Classroom"
4. Select End Floor: "Ground Floor"
5. Select End Room: "ISE HOD OFFICE"
6. Click "Find Path"

The system will generate a route that:
- Guides you from 5th Sem A to the stairs on the 2nd floor
- Instructs you to take the stairs down 2 floors to ground floor
- Guides you from the ground floor stairs to the HOD office

## Technical Implementation

### Key Files Modified

1. **`utils/pathfinding.ts`**
   - Added `findMultiFloorPath()` function
   - Detects floor changes and routes through stairs
   - Generates floor transition instructions

2. **`pages/NavigationPage.tsx`**
   - Added separate floor selectors for start and end points
   - Updated UI to support cross-floor selection
   - Maintains separate room lists for each floor

3. **`constants.ts`**
   - Renamed stair points for clarity (stairs-ground, stairs-first, stairs-second)
   - Updated path IDs to match new stair naming

4. **`components/ARView.tsx`**
   - Enhanced direction icons for floor transitions
   - Better visual feedback for up/down movements

### Stair Points
Each floor must have a designated stair point:
- Ground Floor: `stairs-ground`
- First Floor: `stairs-first`
- Second Floor: `stairs-second`

The pathfinding algorithm automatically finds these points and routes through them.

## Future Enhancements

Potential improvements:
- Support for elevators
- Multiple stairwell options
- Accessibility routes
- Real-time floor detection using device sensors
- 3D visualization of multi-floor paths

## Troubleshooting

**No path found between floors:**
- Ensure stair points exist on both floors
- Verify paths connect rooms to stairs on each floor
- Check that stair point names include "stairs" (case-insensitive)

**Wrong floor displayed:**
- Use the "View Floor" selector to change the map view
- The map shows one floor at a time for clarity

## Notes

- The system currently supports navigation within a single building
- Cross-building navigation would require outdoor path segments
- All floor numbers use 0-based indexing (0 = Ground Floor)