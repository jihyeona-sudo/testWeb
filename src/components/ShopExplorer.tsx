import React, { useState } from 'react';
import { ShoppingBag, ShoppingCart, Check, CreditCard, ChevronRight, Fuel, Smartphone, Video, Package, RefreshCw } from 'lucide-react';
import { StoreItem, CartItem } from '../types';
import { PRODUCTS } from '../data';

interface ShopExplorerProps {
  onAddToCart: (item: StoreItem, option: string) => void;
  cart: CartItem[];
  cartCount: number;
  onClearCart: () => void;
}

export default function ShopExplorer({ onAddToCart, cart, cartCount, onClearCart }: ShopExplorerProps) {
  const [selectedProduct, setSelectedProduct] = useState<StoreItem | null>(null);
  const [selectedOption, setSelectedOption] = useState('기본색상 / Standard');
  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'cart' | 'submitting' | 'success'>('idle');
  
  const handleItemSelect = (product: StoreItem) => {
    setSelectedProduct(product);
    if (product.category === 'APPAREL') {
      setSelectedOption('카키 그린 / Medium (95)');
    } else {
      setSelectedOption('단일 규격 / Default');
    }
  };

  const handleAddToCartClick = (product: StoreItem) => {
    onAddToCart(product, selectedOption);
    alert(`${product.title} (${selectedOption}) 품목이 탐사 카트에 추가되었습니다.`);
  };

  // Calculate cart total
  const cartTotal = cart.reduce((accum, item) => {
    return accum + (item.item.numericPrice * item.quantity);
  }, 0);

  const startCheckout = () => {
    setCheckoutStep('submitting');
    setTimeout(() => {
      setCheckoutStep('success');
    }, 1500);
  };

  const completeCheckout = () => {
    onClearCart();
    setCheckoutStep('idle');
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface py-24 px-6 animate-fade-in select-none">
      <div className="max-w-6xl mx-auto">
        
        {/* Shopping header */}
        <div className="flex justify-between items-end border-b border-surface-container-high pb-6 mb-10">
          <div>
            <div className="flex items-center gap-1.5 text-brand-yellow mb-2 font-mono text-xs font-bold uppercase">
              <ShoppingBag className="w-4 h-4" />
              <span>NATGEO FIELD GEAR STORE</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">개척자의 어패럴 & 장비</h1>
          </div>
          
          {/* Cart Icon trigger */}
          <button
            onClick={() => setCheckoutStep('cart')}
            className="relative bg-neutral-900 border border-neutral-800 p-3 hover:border-brand-yellow transition-colors cursor-pointer group flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5 text-brand-yellow group-hover:scale-105 transition-transform" />
            <span className="font-mono text-xs font-bold text-white hidden sm:inline">탐사 가방 ({cartCount})</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-yellow text-deep-black w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Store Catalog grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((prod) => {
            return (
              <div 
                key={prod.id}
                className="bg-neutral-950 border border-surface-variant hover:border-brand-yellow transition-all flex flex-col justify-between"
              >
                {/* Visual Block */}
                <div 
                  onClick={() => handleItemSelect(prod)}
                  className="cursor-pointer relative overflow-hidden"
                >
                  {prod.imageUrl ? (
                    <div className="aspect-square bg-surface-gray relative overflow-hidden">
                      <img 
                        src={prod.imageUrl} 
                        alt={prod.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-103 transition-transform duration-500 opacity-85 hover:opacity-100"
                      />
                    </div>
                  ) : (
                    <div className="aspect-square bg-surface-gray flex flex-col items-center justify-center p-8 gap-4 border-b border-surface-container-high">
                      {prod.iconName === 'battery' ? (
                        <Smartphone className="w-16 h-16 text-neutral-500 group-hover:text-brand-yellow" />
                      ) : (
                        <Video className="w-16 h-16 text-neutral-500 group-hover:text-brand-yellow" />
                      )}
                      <div className="text-[11px] bg-brand-yellow/10 border border-brand-yellow/20 text-brand-yellow font-mono px-3 py-1">
                        OUTDOOR DIGITAL GEAR
                      </div>
                    </div>
                  )}
                  
                  {/* Category overlay label */}
                  <span className="absolute top-4 left-4 bg-black/85 text-brand-yellow font-mono text-[10px] tracking-widest px-2 py-0.5 uppercase border border-neutral-800">
                    {prod.category}
                  </span>
                </div>

                {/* Info and buttons */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 
                      onClick={() => handleItemSelect(prod)}
                      className="font-display font-extrabold text-lg text-white hover:text-brand-yellow cursor-pointer leading-tight mb-2"
                    >
                      {prod.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
                      {prod.description}
                    </p>
                    <div className="text-xl font-mono text-brand-yellow font-bold mb-4">
                      {prod.price}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleItemSelect(prod)}
                      className="flex-grow bg-neutral-900 border border-neutral-800 hover:border-neutral-500 text-xs font-mono py-2.5 text-center text-gray-300 transition-colors"
                    >
                      규격확인 / Specs
                    </button>
                    <button
                      onClick={() => {
                        handleItemSelect(prod);
                        handleAddToCartClick(prod);
                      }}
                      className="bg-brand-yellow text-deep-black hover:bg-white text-xs font-display font-extrabold px-4 py-2.5 transition-colors"
                    >
                      담기
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Highlights section */}
        <div className="mt-16 bg-neutral-950 border border-neutral-900 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-gray-400">
          <div className="flex gap-4">
            <Package className="w-8 h-8 text-brand-yellow shrink-0" />
            <div>
              <span className="font-bold text-white block mb-1 font-display">친환경 책임 탐사 패키징</span>
              <p>순수 크래프트 천연 재생 펄프 포장을 통해 지구에 기여하며 탄소 배출량을 절감합니다.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <CreditCard className="w-8 h-8 text-brand-yellow shrink-0" />
            <div>
              <span className="font-bold text-white block mb-1 font-display">전세계 긴급 지원 배송</span>
              <p>오지의 베이스캠프 혹은 해안 세종과학기지를 포함한 전지구 기지망 특송 매뉴얼 탑재.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <RefreshCw className="w-8 h-8 text-brand-yellow shrink-0" />
            <div>
              <span className="font-bold text-white block mb-1 font-display">평생 장비 보증 스킴</span>
              <p>파손되거나 수명이 마각된 보조 배터리는 국외 센터를 통해 친환경 폐기 및 보상 리사이클링 제공.</p>
            </div>
          </div>
        </div>

        {/* Product Spec modal drawer */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/80 z-60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-neutral-950 border-2 border-brand-yellow max-w-lg w-full p-6 relative">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                닫기 ✕
              </button>

              <span className="text-[10px] font-mono text-brand-yellow tracking-widest block mb-1">
                {selectedProduct.category} TECHNICAL SPEC SHEET
              </span>
              <h2 className="font-display font-extrabold text-2xl text-white mb-4">
                {selectedProduct.title}
              </h2>

              <p className="text-xs text-gray-400 leading-relaxed mb-6 bg-neutral-900 p-3 italic border-l border-brand-yellow">
                {selectedProduct.description}
              </p>

              {/* Sizing options if applicable */}
              <div className="mb-6">
                <span className="text-xs font-mono text-gray-500 block mb-2">원하시는 사이즈/구상 선택 :</span>
                {selectedProduct.category === 'APPAREL' ? (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['카키 그린 / Medium (95)', '카키 그린 / Large (100)', '아스팔트 블랙 / Large (100)', '샌드 브라운 / X-Large (105)'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedOption(opt)}
                        className={`p-2 border font-mono text-left ${selectedOption === opt ? 'border-brand-yellow bg-neutral-900 text-white' : 'border-neutral-800 text-gray-400'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    {['단일 규격 / 기본 구성 (Standard Unit)'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedOption(opt)}
                        className={`p-2 border border-brand-yellow bg-neutral-900 text-white font-mono text-left`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Detailed specs */}
              <div className="mb-6">
                <span className="text-xs font-mono text-gray-500 block mb-2">세부 기술 명세 :</span>
                <ul className="text-xs text-neutral-300 space-y-1 bg-surface-gray/40 p-3 font-mono border border-neutral-900 leading-loose">
                  {selectedProduct.specs.map((spec, i) => (
                    <li key={i} className="flex items-start gap-1">
                      <span className="text-brand-yellow mt-0.5">•</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center bg-neutral-900 p-3 border border-neutral-800">
                <div className="text-lg font-mono font-bold text-brand-yellow">
                  {selectedProduct.price}
                </div>
                <button
                  onClick={() => {
                    handleAddToCartClick(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="bg-brand-yellow hover:bg-white text-deep-black font-display font-black text-xs px-6 py-2.5 transition-colors"
                >
                  카트에 담기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* E-Commerce Cart slide dialog */}
        {checkoutStep !== 'idle' && (
          <div className="fixed inset-0 bg-black/90 z-60 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-neutral-950 border border-neutral-800 max-w-lg w-full p-6 relative">
              
              {checkoutStep === 'cart' && (
                <>
                  <button 
                    onClick={() => setCheckoutStep('idle')}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                  <div className="flex items-center gap-2 mb-6">
                    <ShoppingCart className="w-5 h-5 text-brand-yellow" />
                    <h2 className="font-display font-extrabold text-xl text-white">탐사 대원 가방 (Cart)</h2>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-neutral-600 font-mono text-5xl mb-3">EMPTY</div>
                      <p className="text-xs text-gray-500">배낭이 비어있습니다. 상품을 담아 야영 준비를 시작해 주십시오.</p>
                      <button 
                        onClick={() => setCheckoutStep('idle')}
                        className="mt-6 text-brand-yellow hover:underline text-xs"
                      >
                        카탈로그 계속 둘러보기
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="max-h-60 overflow-y-auto space-y-3 mb-6 pr-2">
                        {cart.map((cartItem, idx) => (
                          <div key={idx} className="bg-neutral-900 border border-neutral-800 p-3 flex justify-between items-start">
                            <div>
                              <div className="text-xs font-bold text-white leading-snug">{cartItem.item.title}</div>
                              <div className="text-[10px] text-brand-yellow font-mono mt-1">{cartItem.selectedOption}</div>
                              <div className="text-[10px] text-gray-500 font-mono mt-0.5">수량: {cartItem.quantity}개</div>
                            </div>
                            <div className="text-right font-mono text-xs text-neutral-300 font-bold shrink-0">
                              {cartItem.item.price}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-dashed border-neutral-800 pt-4 mb-6">
                        <div className="flex justify-between items-center text-sm font-mono mb-2">
                          <span className="text-gray-500">탐사기자 특별 할인가</span>
                          <span className="text-green-500">0% 면세 적용</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-neutral-400">최종 장비 청구 총액:</span>
                          <span className="text-lg font-mono font-bold text-brand-yellow">
                            ₩{cartTotal.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={onClearCart}
                          className="w-1/3 bg-neutral-900 hover:bg-neutral-800 text-xs text-gray-400 font-mono py-3"
                        >
                          카프비우기
                        </button>
                        <button
                          onClick={startCheckout}
                          className="flex-grow bg-brand-yellow hover:bg-white text-deep-black font-display font-black text-sm py-3 transition-colors flex items-center justify-center gap-2"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>기지 보급 결제 신청</span>
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}

              {checkoutStep === 'submitting' && (
                <div className="text-center py-12 flex flex-col items-center justify-center gap-4">
                  <div className="animate-spin rounded-full h-10 w-10 border-2 border-brand-yellow border-t-transparent"></div>
                  <div className="text-xs font-mono tracking-widest text-brand-yellow">PROCESSING DOWNLINK TRANSACTION...</div>
                  <p className="text-[11px] text-gray-500">위성 기지 결제 승인을 수신하고 있습니다. 창을 닫지 마십시오.</p>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="text-center py-6">
                  <div className="w-12 h-12 rounded-full bg-green-950 border border-green-500/50 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white mb-2">보급 승인 완료 (APPROVED)</h3>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed mb-6">
                    지정하신 보급 구역(캠프/기지)으로 고품질 장비 수송 스케줄링이 자동 등록되었습니다. 탐사에 안전을 기하십시오.
                  </p>

                  <div className="bg-neutral-900 p-4 border border-neutral-800 text-left font-mono text-[10px] text-gray-500 space-y-1 mb-6">
                    <div>RECEIPT TRACE ID: TX-NG-91185</div>
                    <div>SATELLITE SYNC TIMESTAMP: {new Date().toISOString()}</div>
                    <div>STATUS: IN_TRANSIT (수송대기)</div>
                  </div>

                  <button
                    onClick={completeCheckout}
                    className="w-full bg-brand-yellow text-deep-black font-display font-bold text-xs py-3 hover:bg-white transition-colors"
                  >
                    통합 인덱스로 복귀
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
