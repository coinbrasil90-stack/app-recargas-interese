import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, AlertCircle } from 'lucide-react';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string>("");
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Use a direct server node link for Archive.org to avoid redirect issues
  const PRIMARY_URL = "https://ia800502.us.archive.org/14/items/AceOfBaseHappyNation_201605/Ace%20of%20Base%20-%20Happy%20Nation.mp3";
  // Fallback to a highly reliable Google CDN hosted electronic track (Epoq-Lepidoptera)
  const FALLBACK_URL = "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg";

  useEffect(() => {
    setCurrentUrl(PRIMARY_URL);
  }, []);

  const togglePlay = () => {
    if (error) return;

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error("Audio playback failed:", err.message);
            // Don't immediately stop isPlaying state if it's just a loading delay, 
            // but if it's an error, handleAudioError will catch it via the onError event
            if (err.name === 'NotAllowedError') {
                setIsPlaying(false); // User interaction required
            }
          });
        }
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioError = () => {
    console.warn(`Audio source failed: ${currentUrl}`);
    
    // If we are currently on the primary URL, try the fallback
    if (currentUrl === PRIMARY_URL) {
      console.log("Switching to fallback audio source...");
      setCurrentUrl(FALLBACK_URL);
      // If it was playing, try to resume after switch
      if (isPlaying && audioRef.current) {
        audioRef.current.load();
        // We reset playing state to force user interaction if needed, or we could try auto-play
        // but browsers often block unmuted autoplay after source change without interaction.
        setIsPlaying(false); 
      }
    } else {
      // If fallback also fails, show error
      console.error("All audio sources failed.");
      setError(true);
      setIsPlaying(false);
    }
  };

  // Set default volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  // Reload audio element when URL changes
  useEffect(() => {
    if (audioRef.current && currentUrl) {
      audioRef.current.load();
    }
  }, [currentUrl]);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 animate-in slide-in-from-bottom-10 duration-700">
      <audio 
        ref={audioRef} 
        src={currentUrl} 
        loop 
        preload="auto"
        onError={handleAudioError}
      />
      
      {/* Toggle Button */}
      <button
        onClick={togglePlay}
        disabled={error}
        className={`
          group relative flex items-center justify-center w-12 h-12 rounded-full 
          border transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]
          ${error 
            ? 'bg-red-900/20 border-red-800 text-red-500 cursor-not-allowed' 
            : isPlaying 
              ? 'bg-neon text-black border-neon shadow-[0_0_20px_rgba(40,167,69,0.6)]' 
              : 'bg-black/80 text-gray-400 border-gray-700 hover:border-neon hover:text-white'
          }
        `}
        title={error ? "Erro ao carregar áudio" : isPlaying ? "Pausar Música" : "Tocar Música"}
      >
        {error ? (
           <AlertCircle size={20} />
        ) : isPlaying ? (
          <>
            <Volume2 size={20} className="relative z-10" />
            {/* Pulsing Ring */}
            <span className="absolute inset-0 rounded-full border border-neon/50 animate-ping opacity-75"></span>
          </>
        ) : (
          <VolumeX size={20} />
        )}
        
        {/* Visualizer Bars (Only when playing) */}
        {isPlaying && !error && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-[3px] items-end h-6 pointer-events-none">
            <div className="w-1 bg-neon rounded-t-sm animate-[music-bar_0.5s_ease-in-out_infinite]"></div>
            <div className="w-1 bg-neon rounded-t-sm animate-[music-bar_0.7s_ease-in-out_infinite] animation-delay-100" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-1 bg-neon rounded-t-sm animate-[music-bar_0.4s_ease-in-out_infinite] animation-delay-200" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 bg-neon rounded-t-sm animate-[music-bar_0.6s_ease-in-out_infinite] animation-delay-300" style={{ animationDelay: '0.3s' }}></div>
          </div>
        )}
      </button>
    </div>
  );
};