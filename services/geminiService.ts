import { GoogleGenAI, Type, Modality } from "@google/genai";
import { College, CourseDetails } from "../types";

// Get API key from environment with validation
const getApiKey = () => {
    const apiKey = typeof process !== 'undefined' && process.env.API_KEY 
        ? process.env.API_KEY 
        : null;
    
    // Check if it's a placeholder or invalid
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY' || apiKey.trim() === '') {
        console.warn('⚠️ Gemini API key not configured or is a placeholder');
        return null;
    }
    
    console.log('✅ Gemini API key loaded (length:', apiKey.length, ')');
    return apiKey;
};

// Initialize Gemini AI with validation
const initializeAI = () => {
    const apiKey = getApiKey();
    if (!apiKey) {
        console.error('❌ Gemini API not initialized - invalid or missing API key');
        return null;
    }
    
    try {
        return new GoogleGenAI({ apiKey });
    } catch (error) {
        console.error('❌ Failed to initialize Gemini API:', error);
        return null;
    }
};

const ai = initializeAI();

const collegeSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "Full name of the college or institute." },
        description: { type: Type.STRING, description: "A detailed paragraph describing the college, its history, and key features." },
        images: {
            type: Type.ARRAY,
            description: "A list of 3 placeholder image URLs from picsum.photos for the college.",
            items: { type: Type.STRING }
        },
        courses: {
            type: Type.ARRAY,
            description: "A list of popular courses or departments at the college.",
            items: { type: Type.STRING }
        },
        location: { type: Type.STRING, description: "The city and state where the college is located." }
    },
    required: ["name", "description", "images", "courses", "location"]
};

const courseDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        description: { type: Type.STRING, description: "A brief overview of the course curriculum and focus areas." },
        placements: { type: Type.STRING, description: "Information on placements, including average salary packages, key recruiting companies, and placement rates." },
        ranking: { type: Type.STRING, description: "Any available rankings or accreditations for this specific department or course." }
    },
    required: ["description", "placements", "ranking"]
};

export const getCollegeInfo = async (collegeName: string): Promise<College | null> => {
    // Check if AI is initialized
    if (!ai) {
        console.error('❌ Cannot fetch college info - Gemini API not initialized');
        console.error('Please set a valid GEMINI_API_KEY in your .env.local file');
        throw new Error('Gemini API key is not configured. Please add a valid API key to .env.local file.');
    }
    
    try {
        // Generate unique seed for consistent images per college
        const seed = collegeName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        
        console.log('🔍 Fetching college info for:', collegeName);
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide detailed information about the following college or university: ${collegeName}. 
Include:
- Full official name
- Comprehensive description (location, establishment year, key features, accreditation)
- Popular undergraduate and postgraduate courses/departments
- City and state location

Generate exactly 3 unique placeholder image URLs using this seed: "${seed}". 
Format: https://picsum.photos/seed/[seed]-1/800/400, https://picsum.photos/seed/[seed]-2/800/400, https://picsum.photos/seed/[seed]-3/800/400
Replace [seed] with the actual seed value "${seed}".`,
            config: {
                responseMimeType: "application/json",
                responseSchema: collegeSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const collegeData: College = JSON.parse(jsonText);
        
        console.log('✅ College info fetched successfully');
        return collegeData;

    } catch (error: any) {
        console.error("❌ Error fetching college info from Gemini:", error);
        
        // Handle 401 errors specifically
        if (error?.message?.includes('401') || error?.status === 401) {
            throw new Error('Invalid API key (401 Unauthorized). Please check your GEMINI_API_KEY in .env.local file and ensure it is valid. Get a new key at: https://aistudio.google.com/app/apikey');
        }
        
        // Handle other API errors
        if (error?.message?.includes('API')) {
            throw new Error(`Gemini API Error: ${error.message}`);
        }
        
        throw new Error('Failed to fetch college information. Please check your internet connection and API key.');
    }
};

export const getCourseDetails = async (courseName: string, collegeName: string): Promise<CourseDetails> => {
    const data: Record<string, CourseDetails> = {
        "Computer Science & Engineering": {
            description: "The CSE program focuses on AI, data structures, web dev, and networking.",
            placements: "Top recruiters include Infosys, Wipro, and TCS with avg package 6 LPA.",
            ranking: "NAAC A+ | NBA Accredited"
        },

        "Information Science & Engineering":{
             description: "The CSE program focuses on AI, data structures, web dev, and networking.",
            placements: "Top recruiters include Infosys, Wipro, and TCS with avg package 6 LPA.",
            ranking: "NAAC A+ | NBA Accredited"

        },
         " Electronics & Communication Engineering ":{
             description: "The CSE program focuses on AI, data structures, web dev, and networking.",
            placements: "Top recruiters include Infosys, Wipro, and TCS with avg package 6 LPA.",
            ranking: "NAAC A+ | NBA Accredited"

        },
        "Mechanical Engineering": {
            description: "Focuses on thermodynamics, manufacturing, and CAD/CAM technologies.",
            placements: "Major recruiters: Bosch, Toyota, and HAL. Avg package 5 LPA.",
            ranking: "Ranked 8th among private colleges in Karnataka."
        },
         "Civil Engineering": {
            description: "Focuses on thermodynamics, manufacturing, and CAD/CAM technologies.",
            placements: "Major recruiters: Bosch, Toyota, and HAL. Avg package 5 LPA.",
            ranking: "Ranked 8th among private colleges in Karnataka."
        },
         "Aeronautical Engineering": {
            description: "Focuses on thermodynamics, manufacturing, and CAD/CAM technologies.",
            placements: "Major recruiters: Bosch, Toyota, and HAL. Avg package 5 LPA.",
            ranking: "Ranked 8th among private colleges in Karnataka."
        },
    };
    return data[courseName] || {
        description: "No info available.",
        placements: "N/A",
        ranking: "N/A"
    };
};


export const getSpeechAudio = async (textToSpeak: string): Promise<string | null> => {
    // Check if AI is initialized
    if (!ai) {
        console.warn('⚠️ Cannot generate speech audio - Gemini API not initialized');
        return null; // Silently fail for TTS - not critical
    }
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: `Say with a helpful tone: ${textToSpeak}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || null;

    } catch (error: any) {
        console.error("❌ Error generating speech audio:", error);
        
        // Log 401 errors but don't crash - TTS is optional
        if (error?.message?.includes('401') || error?.status === 401) {
            console.warn('⚠️ Text-to-speech unavailable: Invalid API key');
        }
        
        return null; // Return null for TTS failures - not critical
    }
};