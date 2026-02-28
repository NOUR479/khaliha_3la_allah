import React, { useEffect, useRef, useState } from 'react';
import { X, MapPin, Navigation, Sparkles, Compass, Focus, ChevronUp, Play } from 'lucide-react';
import { Place } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  place: Place;
  onClose: () => void;
}

export default function ARView({ place, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [interactionMessage, setInteractionMessage] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [isScanning, setIsScanning] = useState(true);
  
  // Simulate device orientation for a dynamic "floating" effect
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        streamRef.current = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        
        // Stop scanning animation after 2 seconds to reveal the POI
        setTimeout(() => setIsScanning(false), 2000);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Camera access denied. Please allow camera permissions to use the AR experience.");
      }
    }

    setupCamera();

    // Simulate gyroscope movement if DeviceOrientation is not available
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 60;
      const y = (e.clientY / window.innerHeight - 0.5) * 60;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      // Cleanup: Stop the camera stream properly when component unmounts
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Explicitly stop camera and close
  const handleClose = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    onClose();
  };

  const handleDiscover = () => {
    let message = `You discovered a secret about ${place.name}!`;
    if (place.category === 'Food') {
      message = `Special Offer unlocked: Show this AR screen for a free mint tea at ${place.name}!`;
    } else if (place.region === 'Carthage') {
      message = `Historical Fact: The ruins of ${place.name} date back over 2,000 years to the Punic Wars.`;
    } else if (place.region === 'Sidi Bou Said') {
      message = `Cultural Insight: The blue and white colors of ${place.name} were mandated in the 1920s by Baron d'Erlanger.`;
    }
    
    // Append the description to the discovery message as requested
    setInteractionMessage(`${message}\n\n${place.description}`);
    setShowDetails(false); // Close the bottom sheet so the user can see the AR toast
    setTimeout(() => setInteractionMessage(null), 8000);
  };

  const handleNavigate = () => {
    const destination = encodeURIComponent(`${place.name}, ${place.region}, Tunisia`);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col font-sans overflow-hidden">
      {/* Camera Feed */}
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center bg-zinc-950">
          <div className="bg-zinc-900/90 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
            <Focus className="w-12 h-12 text-zinc-500 mx-auto mb-4" />
            <p className="text-white mb-2 font-medium text-lg">Camera Unavailable</p>
            <p className="text-zinc-400 text-sm max-w-xs mx-auto">{error}</p>
            <button 
              onClick={handleClose}
              className="mt-6 px-6 py-2 bg-white text-black font-medium rounded-full"
            >
              Go Back
            </button>
          </div>
        </div>
      ) : (
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Top Navigation Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-40 pointer-events-none">
        <div className="flex flex-col gap-2">
          <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center space-x-2 w-max">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-white text-xs font-semibold tracking-widest uppercase">Live AR</span>
          </div>
          <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center space-x-2 w-max">
            <Compass className="w-3 h-3 text-indigo-400" />
            <span className="text-white text-xs font-mono">36°51'N 10°19'E</span>
          </div>
        </div>
        
        <button 
          onClick={handleClose}
          className="p-3 bg-black/40 hover:bg-black/60 rounded-full backdrop-blur-xl border border-white/20 transition-all pointer-events-auto shadow-lg"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Scanning Animation */}
      <AnimatePresence>
        {isScanning && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-indigo-900/20"></div>
            <motion.div 
              animate={{ y: ['-100vh', '100vh'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 left-0 right-0 h-1 bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,1)]"
            />
            <div className="text-white font-mono text-sm tracking-widest uppercase bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
              Scanning Environment...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Reticle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-50">
        <Focus className="w-16 h-16 text-white/50" strokeWidth={1} />
      </div>

      {/* Floating POI Marker (Point of Interest) */}
      {!isScanning && !error && (
        <div className="absolute inset-0 flex items-center justify-center z-30 perspective-1000 pointer-events-none">
          <motion.div 
            animate={{ 
              x: offset.x, 
              y: offset.y - 40, // Offset slightly upwards
            }}
            transition={{ type: "spring", stiffness: 70, damping: 25 }}
            className="relative pointer-events-auto cursor-pointer group"
            onClick={() => setShowDetails(true)}
          >
            {/* Marker Pill */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-xl px-4 py-3 rounded-2xl border border-white/30 shadow-2xl flex items-center space-x-3"
            >
              <div className="bg-indigo-500 p-2 rounded-full">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm leading-tight drop-shadow-md">{place.name}</span>
                <span className="text-indigo-200 text-xs font-medium">1.2 km away • Tap to view</span>
              </div>
            </motion.div>

            {/* Connecting Line to Center */}
            <div className="absolute top-full left-1/2 w-px h-16 bg-gradient-to-b from-white/50 to-transparent -translate-x-1/2"></div>
          </motion.div>
        </div>
      )}

      {/* Interaction Toast */}
      <AnimatePresence>
        {interactionMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="absolute top-24 left-4 right-4 z-[60] pointer-events-none"
          >
            <div className="mx-auto max-w-md bg-gradient-to-r from-indigo-500 to-purple-500 p-[1px] rounded-2xl shadow-2xl">
              <div className="bg-zinc-900/95 backdrop-blur-xl p-5 rounded-2xl flex items-start">
                <div className="bg-indigo-500/20 p-3 rounded-full mr-4 shrink-0">
                  <Sparkles className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-2 uppercase tracking-wider">AR Discovery</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">{interactionMessage}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Sheet Details */}
      <AnimatePresence>
        {showDetails && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDetails(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            
            {/* Sheet */}
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-2xl rounded-t-[2rem] border-t border-white/10 z-50 overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="w-full flex justify-center pt-3 pb-2" onClick={() => setShowDetails(false)}>
                <div className="w-12 h-1.5 bg-white/20 rounded-full"></div>
              </div>
              
              <div className="p-6 pt-2">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider rounded-lg border border-indigo-500/30">
                        {place.category}
                      </span>
                      <span className="px-2.5 py-1 bg-white/10 text-zinc-300 text-xs font-bold uppercase tracking-wider rounded-lg border border-white/10">
                        {place.budgetLevel} Budget
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white">{place.name}</h2>
                  </div>
                </div>

                <div className="h-48 w-full rounded-2xl overflow-hidden mb-5 relative">
                  <img 
                    src={place.imageUrl} 
                    alt={place.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                  {place.description}
                </p>

                <div className="flex space-x-3">
                  <button 
                    onClick={handleNavigate}
                    className="flex-1 bg-white text-black py-3.5 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-zinc-200 transition-colors"
                  >
                    <Navigation className="w-5 h-5" />
                    <span>Navigate</span>
                  </button>
                  <button 
                    onClick={handleDiscover}
                    className="flex-1 bg-indigo-600 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-900/20"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Discover</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
