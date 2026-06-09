import React, { useState } from 'react';
import { Compass, Award, Calendar, BookOpen, Heart, Activity, Check, MapPin } from 'lucide-react';
import { CartItem } from '../types';

interface ProfileLogProps {
  savedArticlesCount: number;
  purchasedCount: number;
  viewfinderInteractions: boolean;
  userEmail: string;
}

export default function ProfileLog({ savedArticlesCount, purchasedCount, viewfinderInteractions, userEmail }: ProfileLogProps) {
  // Let's create beautiful badges that unlock dynamically!
  const badges = [
    {
      id: 'badge-1',
      title: '아카디언 연구원',
      desc: '잉카 및 고대 성채 기사를 보관하거나 탐구 완료.',
      icon: BookOpen,
      unlocked: savedArticlesCount > 0,
      unlockHint: '매거진 기사를 보관하여 열기'
    },
    {
      id: 'badge-2',
      title: '광학 렌즈 마스터',
      desc: '조리개와 감도를 조작해 정교한 뷰파인더 셔터를 가동.',
      icon: Compass,
      unlocked: viewfinderInteractions,
      unlockHint: '시네마틱 포토에서 카메라 셔터 작동'
    },
    {
      id: 'badge-3',
      title: '기지 보급 지원단',
      desc: '탐사 쇼핑몰에서 필요한 서모어패럴 및 장비를 보급 완료.',
      icon: Award,
      unlocked: purchasedCount > 0,
      unlockHint: '어패럴 & 아웃도어 탐사장비 결제 승인 완료'
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface py-24 px-6 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Card Header */}
        <div className="bg-neutral-950 border-2 border-brand-yellow p-8 mb-10 relative overflow-hidden">
          
          {/* Decorative compass lines background */}
          <div className="absolute right-0 top-0 w-64 h-64 border-r border-b border-brand-yellow/5 rounded-full pointer-events-none transform translate-x-12 -translate-y-12"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 z-10 relative">
            <div>
              <span className="bg-brand-yellow text-deep-black text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 uppercase mb-3 inline-block">
                OFFICIAL FIELD CREW PASS
              </span>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                {userEmail ? userEmail.split('@')[0].toUpperCase() : 'CREW MEMBER'}
              </h1>
              <div className="text-xs text-gray-400 mt-1 font-mono flex items-center gap-2">
                <MapPin className="w-3 text-brand-yellow h-3" />
                <span>계정: {userEmail || 'explorer@natgeo.com'}</span>
              </div>
            </div>

            {/* Simulated QR block representing official portal credentials */}
            <div className="p-2.5 bg-brand-yellow border border-brand-yellow flex flex-col items-center justify-center font-mono text-[9px] text-deep-black font-bold h-16 w-32 shrink-0 select-none">
              <div>GEO-PORTAL v4.1</div>
              <div className="tracking-widest mt-1">★ ★ ★ ★ ★</div>
              <div className="text-[7px] text-zinc-800 tracking-tight mt-1">STATUS: CERTIFIED</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-dashed border-neutral-800 pt-6 mt-8 font-mono text-xs">
            <div>
              <span className="text-gray-500 block">SAVED PAPERS</span>
              <span className="text-lg font-bold text-white">{savedArticlesCount}건</span>
            </div>
            <div>
              <span className="text-gray-500 block">BADGES</span>
              <span className="text-lg font-bold text-white">{unlockedCount} / 3개</span>
            </div>
            <div>
              <span className="text-gray-500 block">STATUS</span>
              <span className="text-lg font-bold text-green-500">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Dynamic Expedition Badges checklist */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6 border-b border-neutral-900 pb-3">
            <Award className="w-5 h-5 text-brand-yellow" />
            <h2 className="font-display font-extrabold text-xl text-white tracking-tight uppercase">EXPEDITION BADGES (탐사 훈장 성과)</h2>
          </div>

          <div className="space-y-4">
            {badges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <div 
                  key={badge.id}
                  className={`border p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                    badge.unlocked 
                      ? 'bg-neutral-950 border-brand-yellow/80 text-white' 
                      : 'bg-neutral-950/40 border-neutral-900 text-gray-500'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 border shrink-0 ${badge.unlocked ? 'border-brand-yellow bg-neutral-900 text-brand-yellow' : 'border-neutral-900 text-gray-700'}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-base ${badge.unlocked ? 'text-white' : 'text-neutral-600'}`}>
                        {badge.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {badge.desc}
                      </p>
                    </div>
                  </div>

                  <div className="w-full sm:w-auto shrink-0 text-right mt-2 sm:mt-0">
                    {badge.unlocked ? (
                      <span className="inline-flex items-center gap-1.5 bg-green-950/55 border border-green-500/30 text-green-400 text-[10px] font-mono px-3 py-1 font-bold">
                        <Check className="w-3 h-3" />
                        UNLOCKED (달성 완료)
                      </span>
                    ) : (
                      <span className="inline-block bg-neutral-900 border border-neutral-800 text-[10px] text-gray-500 font-mono px-3 py-1 text-center">
                        HINT: {badge.unlockHint}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Member guidelines footer */}
        <div className="bg-neutral-950 border border-neutral-900 p-6 text-xs text-gray-500 leading-relaxed">
          <h4 className="font-display font-bold text-neutral-300 mb-2 uppercase">탐사대 대원 서약</h4>
          <p>
            내셔널지오그래픽 정회원은 지구의 자연 경관을 보존하고 위태로운 동식물들의 무분별한 훼손을 차단하는 인도적 책임 가이드라인을 엄수합니다. 가상 포털 전산망은 이익 배당이 아닌 지구 보전 지원에 동시 참여자로 승인되었음을 간인합니다.
          </p>
        </div>

      </div>
    </div>
  );
}
