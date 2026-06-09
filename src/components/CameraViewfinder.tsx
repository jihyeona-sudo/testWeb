import React, { useState } from 'react';
import { Camera, Sliders, Info, Aperture, Eye, Sparkles } from 'lucide-react';
import { PHOTO_SANDBOX_LIST } from '../data';

export default function CameraViewfinder() {
  const [selectedPhoto, setSelectedPhoto] = useState(PHOTO_SANDBOX_LIST[0]);
  
  // Photography sandbox settings
  const [aperture, setAperture] = useState(4.0); // f/2.8 to f/16
  const [iso, setIso] = useState(200); // 100 to 3200
  const [shutterSpeed, setShutterSpeed] = useState(1000); // 1/60s to 1/2000s
  
  const [isShutterFlashing, setIsShutterFlashing] = useState(false);
  const [hasCaptured, setHasCaptured] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  // Compute live visual filters based on sandbox parameters
  // Aperture controls depth of field blur - small f/number means high blur in background!
  const blurDepth = Math.max(0, (8 - aperture) * 1.5);
  
  // ISO controls noise/grain - higher ISO means more grainy noise filter!
  const opacityGrain = Math.min(0.4, (iso - 100) / 3100);

  // Shutter Speed controls dynamic ambient tone or crispness
  const exposureLevel = 1.0 + (3200 / iso) * (1 / shutterSpeed) * (aperture * aperture) * 0.05;
  // Bound exposure level
  const finalExposure = Math.max(0.6, Math.min(1.4, exposureLevel));

  const handleCapture = () => {
    setIsShutterFlashing(true);
    setTimeout(() => {
      setIsShutterFlashing(false);
      setHasCaptured(true);
    }, 150);
  };

  const resetSandbox = () => {
    setAperture(parseFloat(selectedPhoto.defaultAperture.replace('f/', '')));
    setIso(parseInt(selectedPhoto.defaultIso));
    setShutterSpeed(parseInt(selectedPhoto.defaultShutter.replace('1/', '')));
    setHasCaptured(false);
  };

  return (
    <div className="min-h-screen bg-black/95 text-on-surface py-24 px-6 select-none animate-fade-in">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2 text-brand-yellow">
              <Camera className="w-5 h-5 animate-pulse" />
              <span className="font-mono text-xs tracking-widest font-bold uppercase">MISSION VIEWFINDER SYSTEM</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
              가상 조리개 뷰파인더
            </h1>
            <p className="text-gray-400 mt-2 max-w-xl text-sm font-sans">
              내셔널지오그래픽 다큐멘터리 사진가들의 기법을 시뮬레이터로 학습합니다. 조리개와 ISO를 조절하여 현물의 노출과 초점을 완성하세요.
            </p>
          </div>

          <button 
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            className="flex items-center gap-2 text-xs font-mono border border-surface-container-highest px-3 py-1.5 hover:border-brand-yellow text-gray-400 hover:text-white transition-colors"
          >
            <Info className="w-4 h-4" />
            <span>도움말 {showGuide ? '접기' : '열기'}</span>
          </button>
        </div>

        {/* Photography Guide overlay block */}
        {showGuide && (
          <div className="bg-surface-container-low border-l-4 border-brand-yellow p-4 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in text-xs leading-relaxed">
            <div>
              <span className="font-bold text-brand-yellow block mb-1">1. Aperture (조리개 f값)</span>
              <p className="text-gray-400">
                f값이 작을수록(렌즈 개방) 초점이 맞는 부위 이외가 부드럽게 흐려집니다(아웃포커스). 높을수록 전반적으로 뚜렷해집니다.
              </p>
            </div>
            <div>
              <span className="font-bold text-brand-yellow block mb-1">2. ISO (감도)</span>
              <p className="text-gray-400">
                빛을 받아들이는 센서 예민성입니다. 높을수록 어두운 곳에서 노출이 밝아지지만 고주파 노이즈(입자 필터)가 발생합니다.
              </p>
            </div>
            <div>
              <span className="font-bold text-brand-yellow block mb-1">3. Shutter Speed (셔터스피드)</span>
              <p className="text-gray-400">
                센서가 열리는 분속입니다. 속도가 대단히 빠를수록 움직이는 동물이 흔들림 없이 정제 격투 상태로 정합되게 찍힙니다.
              </p>
            </div>
          </div>
        )}

        {/* Carousel Photo Selectors */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {PHOTO_SANDBOX_LIST.map((photo) => (
            <button
              key={photo.id}
              onClick={() => {
                setSelectedPhoto(photo);
                setAperture(parseFloat(photo.defaultAperture.replace('f/', '')));
                setIso(parseInt(photo.defaultIso));
                setShutterSpeed(parseInt(photo.defaultShutter.replace('1/', '')));
                setHasCaptured(false);
              }}
              className={`p-3 text-left border cursor-pointer transition-colors ${
                selectedPhoto.id === photo.id 
                  ? 'bg-neutral-900 border-brand-yellow text-white' 
                  : 'bg-neutral-950 border-neutral-900 text-gray-400 hover:border-neutral-700'
              }`}
            >
              <div className="text-[10px] font-mono text-brand-yellow mb-1">{photo.location.toUpperCase()}</div>
              <div className="font-display font-black text-xs md:text-sm line-clamp-1">{photo.title}</div>
            </button>
          ))}
        </div>

        {/* Interactive Layout: Screen Viewfinder left, Sliders right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Visual Viewfinder Column (2 columns span on large) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            
            {/* Viewfinder Frame Stage */}
            <div className="relative w-full aspect-[4/3] bg-neutral-950 border border-neutral-800 overflow-hidden select-none">
              
              {/* Camera Image with custom interactive CSS effects based on parameters */}
              <div className="absolute inset-0 w-full h-full transition-all duration-300 overflow-hidden">
                <img
                  src={selectedPhoto.baseImg}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{
                    filter: `brightness(${finalExposure})`,
                    transform: `scale(${1.02})`
                  }}
                />

                {/* Simulated focal depth layers using standard clean CSS blurred overlays */}
                <div 
                  className="absolute inset-0 bg-transparent transition-all pointer-events-none"
                  style={{
                    backdropFilter: `blur(${blurDepth}px)`,
                    maskImage: 'radial-gradient(circle, transparent 25%, black 85%)',
                    WebkitBackdropFilter: `blur(${blurDepth}px)`,
                    WebkitMaskImage: 'radial-gradient(circle, transparent 25%, black 85%)'
                  }}
                />

                {/* ISO Grain Simulated Texture overlay */}
                <div 
                  className="absolute inset-0 bg-white/5 pointer-events-none mix-blend-overlay"
                  style={{
                    backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
                    backgroundSize: '3px 3px',
                    opacity: opacityGrain
                  }}
                />
              </div>

              {/* Shutter Flash light simulation effect */}
              {isShutterFlashing && (
                <div className="absolute inset-0 bg-white z-50 animate-flash"></div>
              )}

              {/* Viewfinder HUD Overlays - Sharp Geometric Golden frame indicators */}
              <div className="absolute top-6 left-6 w-10 h-10 viewfinder-corner-tl opacity-80"></div>
              <div className="absolute top-6 right-6 w-10 h-10 viewfinder-corner-tr opacity-80"></div>
              <div className="absolute bottom-6 left-6 w-10 h-10 viewfinder-corner-bl opacity-80"></div>
              <div className="absolute bottom-6 right-6 w-10 h-10 viewfinder-corner-br opacity-80"></div>

              {/* Viewfinder Center Crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-12 h-0.5 bg-brand-yellow"></div>
                <div className="h-12 w-0.5 bg-brand-yellow absolute"></div>
                <div className="w-16 h-16 border border-brand-yellow rounded-full absolute"></div>
              </div>

              {/* Top Sensor Info Overlay */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-black/75 px-4 py-1 border border-neutral-800 text-white font-mono text-[10px] tracking-widest uppercase rounded">
                EXPOSURE: {finalExposure > 1.2 ? 'OVER' : finalExposure < 0.8 ? 'UNDER' : 'BALANCED'}
              </div>

              {/* Bottom HUD - Live Telemetry values */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between bg-black/85 border border-dashed border-neutral-800 p-3 font-mono text-xs text-white">
                <div className="flex items-center gap-1">
                  <Aperture className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>f/{aperture.toFixed(1)}</span>
                </div>
                <div>ISO {iso}</div>
                <div>1/{shutterSpeed}S</div>
                <div className="text-[10px] text-gray-500 hidden sm:block">GRID LOCKED</div>
              </div>

            </div>

            {/* Quick action triggers below viewfinder */}
            <div className="flex justify-between items-center bg-neutral-900 p-4 border border-neutral-800">
              <div className="text-xs font-mono text-gray-400">
                탐험대원 기기명: <span className="text-white font-bold ml-1">L-CAMERA EX1</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetSandbox}
                  className="bg-neutral-800 hover:bg-neutral-700 hover:text-white px-3 py-1.5 text-xs text-gray-400 font-mono transition-colors"
                >
                  초기화
                </button>
                <button
                  type="button"
                  onClick={handleCapture}
                  className="bg-brand-yellow text-deep-black font-display font-black text-xs px-4 py-1.5 hover:bg-white transition-colors flex items-center gap-1"
                >
                  <Camera className="w-4 h-4" />
                  <span>셔터 작동</span>
                </button>
              </div>
            </div>

            {hasCaptured && (
              <div className="bg-green-950/40 border border-green-500/50 p-4 text-xs font-sans text-green-400 flex items-center justify-between animate-fade-in">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>성공! 탐사 센서 필름이 100% 해상도로 노출 완결되었습니다.</span>
                </div>
                <button 
                  onClick={() => setHasCaptured(false)}
                  className="text-white underline hover:opacity-85 text-[10px]"
                >
                  지우기
                </button>
              </div>
            )}

          </div>

          {/* Interactive controls column (1 column wide) */}
          <div className="bg-neutral-950 border border-neutral-900 p-6 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              
              <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
                <Sliders className="w-4 h-4 text-brand-yellow" />
                <h3 className="font-display font-semibold text-sm tracking-wide text-white uppercase">TUNING PANEL</h3>
              </div>

              {/* Slider 1: Aperture */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">조리개 (Aperture)</span>
                  <span className="text-brand-yellow font-bold">f/{aperture.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="2.8"
                  max="16.0"
                  step="0.1"
                  value={aperture}
                  onChange={(e) => setAperture(parseFloat(e.target.value))}
                  className="w-full accent-brand-yellow cursor-pointer bg-neutral-900 h-1 rounded"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                  <span>f/2.8 (얕은 심도)</span>
                  <span>f/16 (깊은 심도)</span>
                </div>
              </div>

              {/* Slider 2: ISO */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">감도 (ISO Sensitivity)</span>
                  <span className="text-brand-yellow font-bold">{iso}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3200"
                  step="100"
                  value={iso}
                  onChange={(e) => setIso(parseInt(e.target.value))}
                  className="w-full accent-brand-yellow cursor-pointer bg-neutral-900 h-1 rounded"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                  <span>ISO 100 (정적/낮)</span>
                  <span>ISO 3200 (고풍노이즈)</span>
                </div>
              </div>

              {/* Slider 3: Shutter Speed */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">셔터스피드 (Speed)</span>
                  <span className="text-brand-yellow font-bold">1/{shutterSpeed}S</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="2000"
                  step="20"
                  value={shutterSpeed}
                  onChange={(e) => setShutterSpeed(parseInt(e.target.value))}
                  className="w-full accent-brand-yellow cursor-pointer bg-neutral-900 h-1 rounded"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                  <span>1/60s (동작 흐림)</span>
                  <span>1/2000s (정지 샷)</span>
                </div>
              </div>

            </div>

            {/* Explanatory summary of selected element */}
            <div className="mt-8 border-t border-neutral-950 pt-6">
              <div className="bg-neutral-900/60 p-4 border border-dashed border-neutral-800 text-xs">
                <div className="font-bold text-white flex items-center gap-1.5 mb-1 text-brand-yellow">
                  <Eye className="w-3.5 h-3.5" />
                  <span>탐사 작가 코멘트</span>
                </div>
                <p className="text-gray-400 italic font-light leading-relaxed">
                  "{selectedPhoto.description}"
                </p>
                <div className="text-[10px] font-mono text-gray-500 mt-2 text-right">
                  - {selectedPhoto.photographer} 만행
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
