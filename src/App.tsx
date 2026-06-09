import React, { useState } from 'react';
import { 
  BookOpen, 
  Camera, 
  ShoppingBag, 
  User, 
  ArrowRight, 
  Play, 
  Smartphone, 
  Video,
  ThumbsUp,
  Instagram,
  Youtube,
  Globe,
  Compass,
  Bookmark
} from 'lucide-react';

import { TabType, Article, StoreItem, CartItem } from './types';
import { ARTICLES, PRODUCTS } from './data';

// Modular Child Screen Components
import Navigation from './components/Navigation';
import MagazineDetail from './components/MagazineDetail';
import VideoPlayer from './components/VideoPlayer';
import CameraViewfinder from './components/CameraViewfinder';
import ShopExplorer from './components/ShopExplorer';
import ProfileLog from './components/ProfileLog';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('explore');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom video popup control
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);

  // States for gamified metrics/history
  const [savedArticles, setSavedArticles] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchasedCount, setPurchasedCount] = useState(0);
  const [hasInteractedWithViewfinder, setHasInteractedWithViewfinder] = useState(false);

  // User metadata (simulated based on environments)
  const userEmail = "ji_hyeona@naver.com";

  // Filter magazines/news items based on search query
  const filteredArticles = ARTICLES.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle adding products to cart
  const handleAddToCart = (item: StoreItem, selectedOption: string) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id && c.selectedOption === selectedOption);
      if (existing) {
        return prev.map(c => 
          c.item.id === item.id && c.selectedOption === selectedOption 
            ? { ...c, quantity: c.quantity + 1 } 
            : c
        );
      }
      return [...prev, { item, quantity: 1, selectedOption }];
    });
  };

  const handleClearCart = () => {
    setCart([]);
    setPurchasedCount(prev => prev + 1);
  };

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    // Mark as saved/viewed to unlock badge
    if (!savedArticles.includes(article.id)) {
      setSavedArticles(prev => [...prev, article.id]);
    }
    // Scroll window back to top for nice read entry
    window.scrollTo({ top: 0 });
  };

  // Helper values
  const totalCartCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  // Monitor shutter simulation
  const triggerViewfinderActivity = () => {
    setHasInteractedWithViewfinder(true);
  };

  // Quick navigation to Store item from main homepage apparel card
  const handleQuickStoreSelect = () => {
    setCurrentTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-deep-black min-h-screen text-on-surface font-sans flex flex-col justify-between pb-20 md:pb-0">
      
      {/* Universal brand Navigation header with reactive Drawer */}
      <Navigation 
        currentTab={currentTab} 
        onTabChange={(tab) => {
          setCurrentTab(tab); 
          setSelectedArticle(null); // Return to list view
          window.scrollTo({ top: 0 });
        }} 
        onSearch={(query) => {
          setSearchQuery(query);
          if (query) {
            setCurrentTab('explore'); // Reset to list results
            setSelectedArticle(null);
          }
        }}
      />

      {/* Main Container Wrapper */}
      <main className="w-full max-w-[1280px] mx-auto flex-grow">
        
        {/* Render Single Article Detail Screen (Reading mode overlay) */}
        {selectedArticle ? (
          <MagazineDetail 
            article={selectedArticle} 
            onBack={() => setSelectedArticle(null)} 
          />
        ) : (
          <>
            {/* EXPLORE / HOME TAB */}
            {currentTab === 'explore' && (
              <div className="animate-fade-in">
                
                {/* Search result header if search is actively used */}
                {searchQuery && (
                  <div className="pt-24 px-6 mb-4">
                    <div className="font-mono text-xs text-brand-yellow mb-1 uppercase">SEARCH RESULTS</div>
                    <h2 className="font-display font-extrabold text-xl text-white">
                      "{searchQuery}" 검색어에 대응하는 결과: <span className="text-brand-yellow font-mono">{filteredArticles.length}건</span>
                    </h2>
                    <button 
                      onClick={() => { setSearchQuery(''); }}
                      className="text-xs text-gray-400 underline hover:text-white mt-1"
                    >
                      검색 취소하기
                    </button>
                  </div>
                )}

                {/* Hero Banner Section (Only visible when not searching) */}
                {!searchQuery && (
                  <section className="relative w-full h-[70vh] min-h-[500px] mb-16 overflow-hidden md:mt-16 pt-16 md:pt-0">
                    <img 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLu45AQBvxAaPY5E6ImcNyP8TL_snVEcKDBpGMIPV2pzTIqFvUn98NJJo-xWnRv13He_gTyITdaT-pU8zHux-gvXLZXdCBJylqCzm13MjzQZReF22E2BvyTfqknByIgM3N44e4MiJE08Jow2OcvfYQba3FykVRIPPWkmmJrbTOnXBjltMgYC37VQIJVhOgB-ka34vANuR5mKRUbem1J8__82y8Kv7PTovG9_N9JopphkaLW8s2xUdIoW_RoO" 
                      alt="Global Exploration" 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover z-0 filter brightness-95 transform scale-102"
                    />
                    
                    {/* Dark gradient overlay for typography readability */}
                    <div className="absolute inset-0 text-overlay-gradient z-10 flex flex-col justify-end p-6 md:p-12 pb-14">
                      <div className="max-w-2xl">
                        <span className="inline-block bg-brand-yellow text-deep-black font-display font-bold text-xs px-2 py-0.5 mb-4 uppercase select-none">
                          Disney Plus 특별 다큐
                        </span>
                        <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-4 leading-tight tracking-tight">
                          지구, 경이로운 행성<br/>윌 스미스가 알려주는 지구의 비밀
                        </h1>
                        <p className="font-sans font-light text-base md:text-lg text-gray-300 mb-6 leading-relaxed line-clamp-2 md:line-clamp-none">
                          대기권을 돌파하는 화산폭발부터 마리아나 해구 심연 속 생명의 숨결까지, 자연의 웅장함과 생명의 신비를 고스란히 담은 가장 가슴 벅찬 대탐사 여정.
                        </p>
                        <button 
                          onClick={() => setIsVideoPlayerOpen(true)}
                          className="bg-brand-yellow hover:bg-white text-deep-black font-display font-extrabold text-xs px-6 py-3 uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer shadow-xl select-none"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>Watch Now</span>
                        </button>
                      </div>
                    </div>
                    {/* Interactive Progress Scroll Line representation */}
                    <div className="absolute top-0 left-0 h-[2px] bg-brand-yellow z-20 w-1/3"></div>
                  </section>
                )}

                {/* Magazine Section */}
                <section className="px-6 mb-16">
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-wider border-l-4 border-brand-yellow pl-4 uppercase">
                      MAGAZINE
                    </h2>
                    <div className="h-[1px] bg-neutral-900 flex-grow"></div>
                  </div>

                  {filteredArticles.length === 0 ? (
                    <div className="text-center py-12 bg-neutral-950 border border-neutral-900 rounded p-6">
                      <p className="text-xs text-gray-500">지정된 내용에 매칭되는 매거진 발행 글을 영구 수신할 수 없습니다.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      
                      {/* Featured Magazine Card (Inca Explorer) */}
                      {filteredArticles.find(a => a.id === 'inca-empire') && (
                        <article 
                          onClick={() => handleArticleClick(ARTICLES[0])}
                          className="col-span-1 md:col-span-2 lg:col-span-2 relative group cursor-pointer"
                        >
                          <div className="w-full aspect-[16/9] relative ng-border overflow-hidden bg-surface-gray">
                            <img 
                              src="https://lh3.googleusercontent.com/aida/AP1WRLtC_VdJIu10E3o_ImVTZ1il_kWg9ikSebdDRium5nUS9F2IXBHNuVfKRS6ajA-7CZ2EdQ62hNaJXhNHw67DdA6Vsm5xt-LVDGKWqzJVe_o03-0_ydD6wB5OKt_QvGS7nqnxfYFYoQvnK8qsxGS0K884vuyleRsWoeA8Vqa3wPV-zymQ-IbdUTSPf2XeyWVqDU3pS_CSTHLrxE_Mi3KqCkRmL6h71knQh0XO2roCrkA22RsmNvt7pj3FUA8" 
                              alt="Magazine Feature" 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 text-overlay-gradient"></div>
                            
                            <div className="absolute bottom-0 left-0 w-full p-6 z-10">
                              <span className="text-brand-yellow font-display font-black text-xs block mb-2 uppercase tracking-widest">
                                MAGAZINE FEATURE
                              </span>
                              <h3 className="font-display font-extrabold text-lg md:text-2xl text-white group-hover:text-brand-yellow transition-colors leading-snug">
                                내셔널지오그래픽 매거진 6월 호 | 사라진 잉카 제국의 성채를 찾아서
                              </h3>
                            </div>
                          </div>
                        </article>
                      )}

                      {/* Secondary Article Column items (Morocco Traveler & Tiger Kids) */}
                      <div className="flex flex-col gap-6">
                        {filteredArticles.filter(a => a.id !== 'inca-empire').map((art) => {
                          return (
                            <article 
                              key={art.id}
                              onClick={() => handleArticleClick(art)}
                              className="flex gap-4 group cursor-pointer bg-neutral-950 border border-neutral-900 hover:border-brand-yellow p-4 transition-all"
                            >
                              <div className="w-24 h-24 flex-shrink-0 bg-surface-gray relative overflow-hidden">
                                <img 
                                  src={art.imageUrl} 
                                  alt={art.title} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                                />
                              </div>
                              <div className="flex flex-col justify-center max-w-[70%]">
                                <span className="text-brand-yellow font-mono text-[10px] mb-1 uppercase tracking-wider block">
                                  {art.category}
                                </span>
                                <h4 className="font-display font-extrabold text-sm text-white group-hover:text-brand-yellow transition-colors line-clamp-2 leading-snug">
                                  {art.title}
                                </h4>
                              </div>
                            </article>
                          );
                        })}
                      </div>

                    </div>
                  )}
                </section>

                {/* Store Preview Section */}
                {!searchQuery && (
                  <section className="px-6 mb-20">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <h2 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-wider border-l-4 border-brand-yellow pl-4 uppercase">
                          STORE
                        </h2>
                        <div className="h-[1px] bg-neutral-900 w-24"></div>
                      </div>
                      <button 
                        onClick={() => { setCurrentTab('shop'); window.scrollTo({ top: 0 }); }}
                        className="text-brand-yellow font-display font-black text-xs hover:text-white transition-colors flex items-center gap-1.5 uppercase tracking-widest cursor-pointer select-none"
                      >
                        VIEW ALL <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Bento Grid Layout exactly as requested in reference layout */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      {/* Grid Item 1: Apparel folded t-shirt link */}
                      <div 
                        onClick={handleQuickStoreSelect}
                        className="col-span-2 md:col-span-2 aspect-square relative group overflow-hidden bg-neutral-950 border border-neutral-900 hover:border-brand-yellow transition-all cursor-pointer"
                      >
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl74CN6X6MKCj-2N-wWo61Yw2VLMhjNDYZkt3mGLWLY87i444LZ3HsfmMUdRaqQekCvNMG5vIftYL5cl7wFXIdHQB4NqMS9Isegk9JKZfJhHKzLvRA4cV6-Juv-Bx1-xHChbow0NEZXo_gwNS65KGGQQjUhLfWkJvwEEcFbGxF0dVnnkbbCMUUwhT2O7J348zvuE4mICHylyFDbq60XwuFCsxaBX8aMl19si7nuWjiBpM2BuGB3SbxnbU69a4BlxOiJPHOk_072B7Y" 
                          alt="Apparel Space" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/50 to-transparent">
                          <span className="text-brand-yellow font-mono text-[10px] tracking-widest uppercase block mb-1">APPAREL</span>
                          <p className="font-display font-black text-xs md:text-sm text-white line-clamp-1">내셔널지오그래픽 어패럴 26 Summer NRN</p>
                        </div>
                      </div>

                      {/* Grid Item 2: Mobile Accessory Battery simulation with direct icon */}
                      <div 
                        onClick={handleQuickStoreSelect}
                        className="col-span-1 aspect-square relative group bg-neutral-950 border border-neutral-900 hover:border-brand-yellow transition-colors cursor-pointer p-4 flex flex-col items-center justify-center text-center"
                      >
                        <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-full group-hover:border-brand-yellow mb-2 transition-colors shrink-0">
                          <Smartphone className="w-8 h-8 text-neutral-400 group-hover:text-brand-yellow transition-colors" />
                        </div>
                        <span className="text-brand-yellow font-mono text-[9px] uppercase tracking-wider mb-2">MOBILE ACCESSORY</span>
                        <p className="font-display font-black text-xs text-white leading-snug line-clamp-2 px-1">마그네틱 무선충전 보조배터리</p>
                      </div>

                      {/* Grid Item 3: Action Cam space representation with direct icon */}
                      <div 
                        onClick={handleQuickStoreSelect}
                        className="col-span-1 aspect-square relative group bg-neutral-950 border border-neutral-900 hover:border-brand-yellow transition-colors cursor-pointer p-4 flex flex-col items-center justify-center text-center"
                      >
                        <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-full group-hover:border-brand-yellow mb-2 transition-colors shrink-0">
                          <Video className="w-8 h-8 text-neutral-400 group-hover:text-brand-yellow transition-colors" />
                        </div>
                        <span className="text-brand-yellow font-mono text-[9px] uppercase tracking-wider mb-2">ACTION CAM</span>
                        <p className="font-display font-black text-xs text-white leading-snug line-clamp-2 px-1">작지만 위대한 기록</p>
                      </div>

                    </div>
                  </section>
                )}

              </div>
            )}

            {/* STORIES / PHOTO GASETTE TAB */}
            {currentTab === 'stories' && (
              <div onClick={triggerViewfinderActivity}>
                <CameraViewfinder />
              </div>
            )}

            {/* SHOP / STORE TAB */}
            {currentTab === 'shop' && (
              <ShopExplorer 
                onAddToCart={handleAddToCart}
                cart={cart}
                cartCount={totalCartCount}
                onClearCart={handleClearCart}
              />
            )}

            {/* PROFILE / LOG STATION TAB */}
            {currentTab === 'profile' && (
              <ProfileLog 
                savedArticlesCount={savedArticles.length}
                purchasedCount={purchasedCount}
                viewfinderInteractions={hasInteractedWithViewfinder}
                userEmail={userEmail}
              />
            )}
          </>
        )}

      </main>

      {/* Cinematic National Geographic Footer exactly as designed */}
      <footer className="w-full bg-surface-container-lowest border-t-4 border-brand-yellow py-12 px-6 flex flex-col items-center gap-6 text-center">
        <div 
          onClick={() => { setCurrentTab('explore'); setSelectedArticle(null); }}
          className="font-display font-black text-xl md:text-3xl text-brand-yellow tracking-tight uppercase cursor-pointer select-none"
        >
          NATIONAL GEOGRAPHIC
        </div>
        
        {/* Editorial quick footer links */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-gray-500 font-sans tracking-wide">
          <a href="#" className="hover:text-brand-yellow transition-colors">About Us</a>
          <span className="text-neutral-800">|</span>
          <a href="#" className="hover:text-brand-yellow transition-colors">Terms of Service</a>
          <span className="text-neutral-800">|</span>
          <a href="#" className="hover:text-brand-yellow transition-colors">Privacy Policy</a>
          <span className="text-neutral-800">|</span>
          <a href="#" className="hover:text-brand-yellow transition-colors">Contact</a>
        </div>

        {/* Dynamic Social Action Hub (With Lucide SVGs) */}
        <div className="flex gap-6 my-2 text-gray-400">
          <a href="#" className="hover:text-brand-yellow transition-all p-1 hover:bg-neutral-900 rounded" title="유튜브 수신">
            <Youtube className="w-5 h-5 focus:animate-bounce" />
          </a>
          <a href="#" className="hover:text-brand-yellow transition-all p-1 hover:bg-neutral-900 rounded" title="인스타그램 탐사">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-brand-yellow transition-all p-1 hover:bg-neutral-900 rounded" title="좋아요 채널">
            <ThumbsUp className="w-5 h-5" />
          </a>
        </div>

        <p className="text-[11px] text-gray-600 font-mono tracking-wider">
          © 2026 National Geographic Partners, LLC. All rights reserved. Powered by Geo-Portal Station.
        </p>
      </footer>

      {/* Bottom Floating Navigation Bar (Mobile Viewports ONLY) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-45 bg-surface-container-lowest/95 backdrop-blur-md border-t border-surface-container-high h-20 flex justify-around items-center px-2 shadow-2xl">
        <button 
          onClick={() => { setCurrentTab('explore'); setSelectedArticle(null); }}
          className={`flex flex-col items-center justify-center w-20 transition-all ${currentTab === 'explore' ? 'text-brand-yellow scale-102 font-bold' : 'text-gray-500 hover:text-white'}`}
        >
          <Compass className="w-5 h-5 mb-1" />
          <span className="font-display font-semibold text-[10px] tracking-widest uppercase">Explore</span>
        </button>
        <button 
          onClick={() => { setCurrentTab('stories'); setSelectedArticle(null); }}
          className={`flex flex-col items-center justify-center w-20 transition-all ${currentTab === 'stories' ? 'text-brand-yellow scale-102 font-bold' : 'text-gray-500 hover:text-white'}`}
        >
          <Camera className="w-5 h-5 mb-1" />
          <span className="font-display font-semibold text-[10px] tracking-widest uppercase">Stories</span>
        </button>
        <button 
          onClick={() => { setCurrentTab('shop'); setSelectedArticle(null); }}
          className={`flex flex-col items-center justify-center w-20 transition-all ${currentTab === 'shop' ? 'text-brand-yellow scale-102 font-bold' : 'text-gray-500 hover:text-white'}`}
        >
          <ShoppingBag className="w-5 h-5 mb-1" />
          <span className="font-display font-semibold text-[10px] tracking-widest uppercase">Shop</span>
        </button>
        <button 
          onClick={() => { setCurrentTab('profile'); setSelectedArticle(null); }}
          className={`flex flex-col items-center justify-center w-20 transition-all ${currentTab === 'profile' ? 'text-brand-yellow scale-102 font-bold' : 'text-gray-500 hover:text-white'}`}
        >
          <User className="w-5 h-5 mb-1" />
          <span className="font-display font-semibold text-[10px] tracking-widest uppercase">Profile</span>
        </button>
      </nav>

      {/* Full-Screen Simulated Cinematic Video Player overlays */}
      <VideoPlayer 
        isOpen={isVideoPlayerOpen} 
        onClose={() => setIsVideoPlayerOpen(false)} 
      />

    </div>
  );
}
