import React, { useState, useEffect, useRef } from 'react';
import { NavigationPath, ARStep, ARStepDirection } from '../types';
import { getSpeechAudio } from '../services/geminiService';


// Audio decoding helpers
function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}


interface ARViewProps {
    path: NavigationPath;
    onExit: () => void;
    onComplete: (path: NavigationPath) => void;
    isIndoor: boolean;
}

const getDirectionIcon = (direction: ARStepDirection) => {
    switch (direction) {
        case 'forward': return '↑';
        case 'left': return '←';
        case 'right': return '→';
        case 'up': return '⬆️';
        case 'down': return '⬇️';
        case 'destination': return '★';
        case 'backwards': return '↓';
        default: return '•';
    }
};

const ARView: React.FC<ARViewProps> = ({ path, onExit, onComplete }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [cameraError, setCameraError] = useState<string | null>(null);

    // Audio states
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [audioCache, setAudioCache] = useState<Record<string, AudioBuffer>>({});
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    
    // Initialize AudioContext
    useEffect(() => {
        const context = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        setAudioContext(context);
        return () => {
            context.close();
        };
    }, []);

    useEffect(() => {
        let stream: MediaStream | null = null;
        
        const startCamera = async () => {
            try {
                if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                    stream = await navigator.mediaDevices.getUserMedia({ 
                        video: { facingMode: "environment" } 
                    });
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                } else {
                    setCameraError("Your browser does not support camera access.");
                }
            } catch (error) {
                console.error("Error accessing camera:", error);
                setCameraError("Could not access the camera. Please grant permission and try again.");
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const currentStep: ARStep | undefined = path.arSteps[currentStepIndex];

    // Effect to play audio for the current step
    useEffect(() => {
        if (!currentStep || !audioContext || isMuted || isSpeaking) {
            return;
        }

        const playAudio = async () => {
            const instructionText = currentStep.instruction;
            setIsSpeaking(true);

            try {
                let buffer = audioCache[instructionText];

                if (!buffer) {
                    const base64Audio = await getSpeechAudio(instructionText);
                    if (base64Audio) {
                        const audioBytes = decode(base64Audio);
                        const decodedBuffer = await decodeAudioData(audioBytes, audioContext, 24000, 1);
                        setAudioCache(prev => ({ ...prev, [instructionText]: decodedBuffer }));
                        buffer = decodedBuffer;
                    }
                }

                if (buffer) {
                    const source = audioContext.createBufferSource();
                    source.buffer = buffer;
                    source.connect(audioContext.destination);
                    source.onended = () => setIsSpeaking(false);
                    source.start();
                } else {
                    setIsSpeaking(false);
                }
            } catch (error) {
                console.error("Failed to play audio cue:", error);
                setIsSpeaking(false);
            }
        };

        playAudio();

    }, [currentStep, audioContext, isMuted]);

    const handleNextOrFinish = () => {
        if (currentStepIndex < path.arSteps.length - 1) {
            setCurrentStepIndex(currentStepIndex + 1);
        } else {
            onComplete(path);
            onExit();
        }
    };

    const handlePrev = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(currentStepIndex - 1);
        }
    };

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center animate-fade-in">
            <div className="absolute inset-0">
                {cameraError ? (
                     <div className="w-full h-full bg-gray-800 flex items-center justify-center text-center text-white p-4">
                        <div>
                            <p className="text-xl font-bold mb-2">Camera Error</p>
                            <p>{cameraError}</p>
                            <p className="mt-4 text-sm">AR view is simulated on a black background.</p>
                        </div>
                    </div>
                ) : (
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
                )}
            </div>

            {/* UI Overlay */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 bg-black bg-opacity-30">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <h2 className="text-white text-xl font-bold">AR Navigation</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setIsMuted(!isMuted)} className="bg-white/30 text-white font-bold p-3 rounded-full shadow-lg hover:bg-white/50 transition-colors">
                            {isMuted ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l-4-4m0 4l4-4" /></svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                            )}
                        </button>
                        <button onClick={onExit} className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-red-600 transition-colors">
                            Exit AR
                        </button>
                    </div>
                </div>

                {/* Main Instruction */}
                {currentStep && (
                    <div className="text-center text-white bg-brand-primary bg-opacity-80 p-6 rounded-xl shadow-2xl animate-slide-in-up">
                        <div className="text-6xl font-bold mb-4">{getDirectionIcon(currentStep.direction)}</div>
                        <p className="text-2xl font-bold mb-2">{currentStep.instruction}</p>
                        <p className="text-lg">{currentStep.distance}</p>
                    </div>
                )}
                
                {/* Footer Controls */}
                <div className="flex justify-between items-center">
                    <button 
                        onClick={handlePrev} 
                        disabled={currentStepIndex === 0}
                        className="bg-white text-brand-dark font-bold py-3 px-6 rounded-full shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
                    >
                        Previous
                    </button>
                    <span className="text-white font-semibold">
                        Step {currentStepIndex + 1} of {path.arSteps.length}
                    </span>
                    <button 
                        onClick={handleNextOrFinish} 
                        className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105"
                    >
                        {currentStepIndex === path.arSteps.length - 1 ? 'Finish' : 'Next'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ARView;