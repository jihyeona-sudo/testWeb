import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, X, Monitor, SkipForward } from 'lucide-react';

interface VideoPlayerProps {
  isOpen: boolean;
  onClose: () => void;
}

const NARRATIONS = [
  { time: 1, text: "우리가 사는 이 작은 푸른 점, 지구." },
  { time: 5, text: "하늘 위에 펼쳐진 찬란한 구름부터..." },
  { time: 9, text: "가장 깊은 심해 깊숙한 곳의 고독까지." },
  { time: 13, text: "윌 스미스와 함께 위대한 생명의 기원을 찾아갑니다." },
  { time: 17, text: "강력한 화산의 폭발, 흐르는 빙하의 힘." },
  { time: 21, text: "지구는 살아있고, 역동적으로 요동칩니다." },
  { time: 25, text: "지금, 디즈니 플러스에서 위대한 지구의 비밀을 확인하세요." },
  { time: 29, text: "행성 최초 탐사 기록 - [지구, 경이로운 행성]" }
];

export default function VideoPlayer({ isOpen, onClose }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [subTitle, setSubTitle] = useState("지구, 경이로운 행성 - 공식 예고 시뮬레이션");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isOpen && isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 30) {
            setIsPlaying(false);
            return 30; // End of documentary trailer
          }
          return prev + 0.5;
        });
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isOpen, isPlaying]);

  useEffect(() => {
    const activeNarration = [...NARRATIONS]
      .reverse()
      .find(n => currentTime >= n.time);
    
    if (activeNarration) {
      setSubTitle(activeNarration.text);
    } else {
      setSubTitle("지구, 경이로운 행성 - 공식 트레일러");
    }
  }, [currentTime]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleReset = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  if (!isOpen) return null;

  // Let's create beautiful ambient backdrop particles matching play progress!
  const progressPercent = (currentTime / 30) * 100;

  return (
    <div className="fixed inset-0 bg-black z-100 flex flex-col justify-between p-6 animate-fade-in overflow-hidden select-none">
      
      {/* Top Controls */}
      <div className="flex justify-between items-center w-full z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow animate-ping"></div>
          <div className="text-xs font-mono text-brand-yellow tracking-wider">NATGEO SATELLITE BROADCAST LINK</div>
        </div>
        <button 
          onClick={onClose}
          className="text-white hover:text-brand-yellow hover:bg-neutral-900 p-2 rounded transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Cinematic Viewport Canvas */}
      <div className="relative flex-grow flex items-center justify-center my-6 rounded-lg bg-neutral-950 border border-neutral-900 overflow-hidden">
        
        {/* Dynamic visual effects representing the Canyon & Space based on play states */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div 
            className="absolute w-96 h-96 rounded-full bg-blue-900/10 blur-[120px] transition-all duration-[2000ms]"
            style={{
              transform: `scale(${1 + (currentTime / 10)})`,
              opacity: isPlaying ? 0.8 : 0.3,
            }}
          />
          <div 
            className="absolute w-80 h-80 rounded-full bg-orange-800/10 blur-[100px] transition-all duration-[3000ms]"
            style={{
              transform: `scale(${1.5 - (currentTime / 15)})`,
              opacity: isPlaying ? 0.7 : 0.2,
            }}
          />
        </div>

        {/* Ambient video frames simulated with gorgeous High-Res CSS graphics */}
        <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center transition-all">
          
          {/* Virtual Film Grain */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_100%,rgba(0,0,0,0.95)_100%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] pointer-events-none"></div>

          {/* Golden Viewfinder Corner Overlays */}
          <div className="absolute top-10 left-10 w-8 h-8 viewfinder-corner-tl opacity-70"></div>
          <div className="absolute top-10 right-10 w-8 h-8 viewfinder-corner-tr opacity-70"></div>
          <div className="absolute bottom-10 left-10 w-8 h-8 viewfinder-corner-bl opacity-70"></div>
          <div className="absolute bottom-10 right-10 w-8 h-8 viewfinder-corner-br opacity-70"></div>

          {/* Live Subtitle Script */}
          <div className="absolute bottom-24 bg-black/80 px-6 py-2.5 border-l-2 border-brand-yellow max-w-xl mx-auto rounded">
            <p className="font-sans text-sm md:text-lg font-bold text-center text-white tracking-wide leading-relaxed animate-pulse-slow">
              {subTitle}
            </p>
          </div>

          {/* Will Smith Narration Vibe Visualization */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 border-2 border-brand-yellow bg-neutral-900/50 flex items-center justify-center rounded-full mb-4 animate-pulse">
              <Monitor className="w-8 h-8 text-brand-yellow" />
            </div>
            <div className="font-display font-black text-2xl md:text-4xl text-white tracking-tight uppercase">
              Disney+ SPECIAL DOCUMENTARY
            </div>
            <div className="text-xs text-gray-400 font-mono mt-2 tracking-wide">
              지구, 경이로운 행성: 원 스미스 가이드
            </div>
          </div>
        </div>

        {/* Mute/Unmute Indicator */}
        {isMuted && (
          <div className="absolute top-6 right-6 bg-red-900/80 border border-red-500 text-white font-mono text-[10px] px-2 py-1">
            MUTED
          </div>
        )}
      </div>

      {/* Play Controls Bar */}
      <div className="bg-neutral-950 border border-neutral-900 p-4 flex flex-col gap-3">
        
        {/* Seek slider */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-gray-500">
            {Math.floor(currentTime / 60)}:{(Math.floor(currentTime % 60)).toString().padStart(2, '0')}
          </span>
          <input
            type="range"
            min="0"
            max="30"
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="flex-grow accent-brand-yellow cursor-pointer bg-neutral-800 h-1 rounded"
          />
          <span className="font-mono text-xs text-gray-500 font-bold">00:30 (PREVIEW)</span>
        </div>

        {/* Action Controls */}
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-brand-yellow hover:bg-white text-deep-black flex items-center justify-center transition-colors shadow-lg cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
            
            <button
              onClick={handleReset}
              className="text-gray-400 hover:text-white p-2"
              title="처음부터"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>

          <div className="text-xs text-gray-500 font-mono hidden md:block">
            SATELLITE DOWNLINK STATUS: <span className="text-green-500 font-bold">STABLE</span>
          </div>
        </div>
      </div>

    </div>
  );
}
