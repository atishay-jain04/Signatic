import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { Link } from 'react-router-dom';

function ScanningIndicator() {
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsScanning(prev => !prev);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-4 left-4 flex items-center space-x-2 z-10">
      <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
        isScanning ? 'bg-cyan-scan animate-pulse' : 'bg-cyan-scan/50'
      }`}></div>
      <div className={`w-2 h-2 rounded-full transition-all duration-500 delay-100 ${
        isScanning ? 'bg-cyan-scan animate-pulse' : 'bg-cyan-scan/50'
      }`}></div>
      <div className={`w-2 h-2 rounded-full transition-all duration-500 delay-200 ${
        isScanning ? 'bg-cyan-scan animate-pulse' : 'bg-cyan-scan/50'
      }`}></div>
      <div className={`w-1 h-1 rounded-full transition-all duration-500 delay-300 ${
        isScanning ? 'bg-cyan-scan animate-pulse' : 'bg-cyan-scan/50'
      }`}></div>
    </div>
  );
}

function CameraFeed() {
  const videoRef = useRef(null);
  const [hasCamera, setHasCamera] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 }
          } 
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasCamera(true);
        }
      } catch (err) {
        console.error('Error accessing camera:', err);
        setError('Camera access denied or not available');
        setHasCamera(false);
      }
    }

    setupCamera();

    // Cleanup function
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  if (error) {
    return (
      <div className="w-full h-full bg-gray-800 rounded-3xl flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-sm mb-2">Camera not available</p>
          <p className="text-xs text-gray-400">Please allow camera access</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-black rounded-3xl overflow-hidden relative">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
        style={{ transform: 'scaleX(-1)' }} // Mirror the video for selfie effect
      />
      {!hasCamera && (
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
          <div className="text-center text-white">
            <p className="text-sm">Loading camera...</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Scan() {
  return (
    <div className="min-h-screen bg-black relative pb-28">
      {/* Top spacing for mobile status bar */}
      <div className="pt-8 sm:pt-12">
        {/* Camera and scanning frame container */}
        <div className="px-4 flex items-center justify-center min-h-[60vh]">
          <div className="relative w-80 h-96 max-w-full">
            {/* Camera feed */}
            <div className="absolute inset-0">
              <CameraFeed />
            </div>
            
            {/* Scanning frame overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Cyan scanning frame corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-cyan-scan rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-cyan-scan rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-cyan-scan rounded-bl-lg"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-cyan-scan rounded-br-lg"></div>
              
              {/* Scanning line animation */}
              <div className="absolute inset-x-4 top-0 h-1 bg-cyan-scan animate-pulse opacity-80"></div>
              
              {/* Scanning dots indicator */}
              <div className="absolute top-6 left-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-scan rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-cyan-scan/70 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-cyan-scan/50 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Translation output card */}
      <div className="absolute bottom-28 left-4 right-4">
        <div className="bg-gray-800/95 backdrop-blur-md rounded-2xl p-6 border border-gray-600/50 shadow-2xl">
          <div className="text-center">
            <p className="text-gray-400 text-sm font-bold mb-2 tracking-widest uppercase">TRANSLATION</p>
            <p className="text-white text-xl font-semibold">Nice to meet you!</p>
          </div>
        </div>
      </div>

      {/* Bottom control buttons */}
      <div className="absolute bottom-32 left-0 right-0 flex items-center justify-center px-8">
        <div className="flex items-center justify-between w-full max-w-xs">
          <Link 
            to="/" 
            className="w-14 h-14 bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-gray-700/80 active:scale-95 transition-all touch-target border border-gray-600/30"
          >
            <ArrowLeft size={22} className="text-white" />
          </Link>
          
          <button className="w-14 h-14 bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-gray-700/80 active:scale-95 transition-all touch-target border border-gray-600/30">
            <RotateCw size={22} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Scan;