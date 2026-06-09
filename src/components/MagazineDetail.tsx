import React, { useState, useEffect } from 'react';
import { ArrowLeft, Aperture, MapPin, Calendar, Clock, Bookmark, Share2 } from 'lucide-react';
import { Article } from '../types';

interface MagazineDetailProps {
  article: Article;
  onBack: () => void;
}

export default function MagazineDetail({ article, onBack }: MagazineDetailProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Monitor document scrolling for the reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface select-text pb-24 animate-fade-in">
      
      {/* Scroll Progress Bar at the top of the viewport (2px height) */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-brand-yellow z-60 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Header */}
      <div className="fixed top-16 left-0 w-full bg-surface-container-lowest/90 backdrop-blur-md border-b border-surface-container-high py-3 px-6 z-40 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-display font-semibold hover:text-brand-yellow transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>매거진 홈으로</span>
        </button>

        <div className="flex gap-4">
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`p-1.5 rounded transition-colors ${isSaved ? 'text-brand-yellow' : 'text-gray-400 hover:text-white'}`}
            title={isSaved ? '기사 보관 해제' : '탐사 기사 보관'}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button 
            type="button"
            className="text-gray-400 hover:text-white p-1.5"
            onClick={() => alert("기사 링크가 클립보드에 복사되었습니다.")}
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero Header Space */}
      <div className="pt-28 max-w-4xl mx-auto px-6">
        
        {/* Category Label */}
        <span className="inline-block bg-brand-yellow text-deep-black font-display font-bold text-xs uppercase px-2 py-0.5 mb-4">
          {article.category}
        </span>

        {/* Title */}
        <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight mb-6">
          {article.title}
        </h1>

        {/* Info Meta */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400 font-mono border-b border-surface-container-high pb-6 mb-8">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
            <span>발행일: {article.publishDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-yellow" />
            <span>독서 분량: 약 6분</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-brand-yellow" />
            <span>현장 구역: {article.cameraSettings.location}</span>
          </div>
        </div>

        {/* Editorial Cover Graphic Framed inside Yellow Portal border */}
        <div className="w-full relative ng-border mb-10 overflow-hidden bg-surface-gray">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            referrerPolicy="no-referrer"
            className="w-full h-[50vh] object-cover"
          />
          {/* Subtle photographer tag inside image edge */}
          <div className="absolute bottom-4 right-4 bg-black/80 text-white text-[11px] font-mono px-3 py-1 border border-neutral-700">
            PHOTO BY {article.photographer.toUpperCase()}
          </div>
        </div>

        {/* Introduction */}
        <p className="text-lg md:text-xl text-neutral-200 font-sans leading-relaxed font-light border-l-2 border-brand-yellow pl-4 mb-10">
          {article.longDescription}
        </p>

        {/* Technical Photography Metadata Viewfinder Detail */}
        <div className="bg-surface-container-low border border-surface-container-high p-6 rounded-none mb-10 font-mono">
          <div className="flex items-center gap-2 mb-4 text-brand-yellow">
            <Aperture className="w-5 h-5" />
            <span className="text-xs font-bold tracking-widest uppercase">FIELD EXPOSURE TELEMETRY</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-xs text-neutral-300">
            <div>
              <span className="text-gray-500 block mb-1">CAMERA BODY</span>
              <span className="font-bold text-white">{article.cameraSettings.camera}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">LENS OPTIC</span>
              <span className="font-bold text-white">{article.cameraSettings.lens}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">SHUTTER DEPTH</span>
              <span className="font-bold text-white">{article.cameraSettings.shutterSpeed}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">APERTURE GAP</span>
              <span className="font-bold text-white">{article.cameraSettings.aperture}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">ISO SENSITIVITY</span>
              <span className="font-bold text-white">{article.cameraSettings.iso}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">EXOTIC LOCATION</span>
              <span className="font-bold text-white">{article.cameraSettings.location}</span>
            </div>
          </div>
        </div>

        {/* Detailed Magazine Body Blocks */}
        <div className="prose prose-invert prose-yellow max-w-none">
          {article.content.map((paragraph, idx) => (
            <p 
              key={idx} 
              className="text-neutral-300 text-base md:text-lg leading-relaxed mb-6 font-normal tracking-wide text-justify"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Interactive Fact Finder Callout */}
        <div className="mt-12 bg-neutral-900 border-t-2 border-brand-yellow p-6">
          <h4 className="font-display font-bold text-base text-brand-yellow mb-2 uppercase">DID YOU KNOW? (탐사 사실 발견)</h4>
          <p className="text-sm text-neutral-300 leading-relaxed">
            내셔널지오그래픽 소속 저널리스트와 기고 탐험가들은 가혹한 영하 40도 환경과 정글 가축 전염병 속에서도 팩트만을 확보하기 위해 연간 수백 시간을 대기합니다. 이 기사는 탐험가들의 소중한 기록이며 지구의 보전을 유일 목표로 발행되었습니다.
          </p>
        </div>

      </div>
    </div>
  );
}
