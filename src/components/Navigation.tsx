import React, { useState } from 'react';
import { Menu, Search, X, BookOpen, Camera, Globe, Compass, ShoppingBag, Info, Shield, HelpCircle } from 'lucide-react';
import { TabType } from '../types';

interface NavigationProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  onSearch: (query: string) => void;
}

export default function Navigation({ currentTab, onTabChange, onSearch }: NavigationProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { label: 'Magazine 발굴지', value: 'explore', icon: BookOpen, desc: '6월호 매거진 기사 및 다큐멘터리' },
    { label: 'Cinematic 포토', value: 'stories', icon: Camera, desc: '카메라 뷰파인더 가상 조화 시뮬레이션' },
    { label: 'Explorer 기어', value: 'shop', icon: ShoppingBag, desc: '어패럴 및 아웃도어 탐사장비' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
  };

  const handleQuickTabSelect = (value: 'explore' | 'stories' | 'shop') => {
    onTabChange(value);
    setIsDrawerOpen(false);
  };

  return (
    <>
      {/* Top Main AppBar */}
      <header className="fixed top-0 left-0 w-full z-45 bg-surface-container-lowest border-b border-surface-container-highest flex justify-between items-center px-6 h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="text-on-surface hover:text-brand-yellow cursor-pointer p-2 -ml-2 hover:bg-neutral-900 rounded transition-colors"
            aria-label="Open drawer menu"
            id="menu-btn"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Logo with the Golden Left Border Bar */}
          <div 
            onClick={() => onTabChange('explore')}
            className="flex items-center cursor-pointer select-none group"
          >
            <div className="font-display text-lg md:text-2xl font-extrabold text-brand-yellow border-l-4 border-brand-yellow pl-2 tracking-tighter uppercase transition-transform group-hover:scale-102">
              NATIONAL GEOGRAPHIC
            </div>
          </div>
        </div>

        {/* Global Action Icons */}
        <div className="flex items-center gap-2">
          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className="relative flex items-center animate-fade-in">
              <input
                type="text"
                placeholder="지구의 지식 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-surface-gray text-white text-sm px-3 py-1.5 pr-8 border border-brand-yellow focus:outline-none focus:ring-1 focus:ring-brand-yellow w-40 md:w-60 h-9 font-sans"
                autoFocus
              />
              <button type="submit" className="absolute right-2 text-brand-yellow hover:text-white">
                <Search className="w-4 h-4" />
              </button>
              <button 
                type="button" 
                onClick={() => { setIsSearchOpen(false); setSearchQuery(''); onSearch(''); }}
                className="ml-2 text-gray-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-on-surface hover:text-brand-yellow cursor-pointer p-2 hover:bg-neutral-900 rounded transition-colors"
              aria-label="Open Search Bar"
            >
              <Search className="w-6 h-6" />
            </button>
          )}
        </div>
      </header>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm transition-opacity"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Lateral Menu Drawer (Left slide) */}
      <div className={`fixed inset-y-0 left-0 transform ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'} w-80 bg-surface-container-low border-r border-surface-container-highest shadow-2xl transition-transform duration-300 ease-out z-55 flex flex-col justify-between p-6 overflow-y-auto`}>
        <div>
          {/* Drawer Header */}
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-surface-container-high">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-6 bg-brand-yellow"></div>
              <h2 className="font-display text-xl font-bold text-brand-yellow tracking-wider">PORTAL INDEX</h2>
            </div>
            <button 
              onClick={() => setIsDrawerOpen(false)}
              className="text-on-surface hover:text-brand-yellow p-1.5 hover:bg-neutral-900 rounded transition-colors"
              aria-label="Close drawer menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Categories */}
          <nav className="flex flex-col gap-3">
            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = currentTab === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleQuickTabSelect(item.value as 'explore' | 'stories' | 'shop')}
                  className={`flex items-start gap-4 p-3 text-left transition-all group ${
                    isActive 
                      ? 'bg-neutral-900/80 border-l-4 border-brand-yellow text-brand-yellow' 
                      : 'text-on-surface hover:bg-neutral-900 border-l-4 border-transparent hover:border-neutral-700'
                  }`}
                >
                  <IconComp className={`w-5 h-5 mt-0.5 ${isActive ? 'text-brand-yellow' : 'text-neutral-400 group-hover:text-brand-yellow'}`} />
                  <div>
                    <div className="font-display font-semibold text-sm tracking-wide uppercase group-hover:text-brand-yellow">{item.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Brand Bottom Signature in Drawer */}
        <div className="mt-8 border-t border-surface-container-high pt-6 flex flex-col gap-2">
          <div className="text-xs text-brand-yellow/80 font-mono">EXPLORER STATION LNK-01</div>
          <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
            지구와 그 너머에 존재하는 모든 비밀을 발굴하고 소통하기 위해 마련된 내셔널지오그래픽 전용 탐사 포털 엔진입니다.
          </p>
        </div>
      </div>
    </>
  );
}
