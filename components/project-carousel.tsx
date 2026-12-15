"use client"
import React, { useState } from 'react';
import Image from 'next/image';

interface ProjectCarouselProps {
  images: string[];
  title: string;
}

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iOSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTYiIGhlaWdodD0iOSIgZmlsbD0iI2U1ZTdlYiIvPjwvc3ZnPg==";

export function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextImage = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  const prevImage = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  // Lógica para deslizar con el dedo en móviles
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) nextImage();
    if (isRightSwipe) prevImage();
  };

  return (
    <div className="w-full">
      {/* DESKTOP PRESENTATION (Fading Carousel with Arrows) */}
      <div className="hidden md:flex flex-col items-center gap-6" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="flex items-center justify-between w-full gap-6">
          
          {images.length > 1 && (
            <button 
              onClick={prevImage}
              className="shrink-0 touch-target flex items-center justify-center bg-background md:hover-surface text-foreground p-3 rounded-full shadow-sm border border-border tap-press focus-ring"
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          )}

          <div 
            className="group relative overflow-hidden w-full max-w-4xl surface-card flex items-center justify-center shadow-2xl transition-shadow duration-700 z-[45]" 
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {images.map((imgSrc, idx) => (
              <Image
                key={idx}
                priority={idx === 0}
                src={imgSrc} 
                alt={`${title} screenshot ${idx + 1}`} 
                width={1920}
                height={1080}
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                sizes="(max-width: 768px) 100vw, 900px"
                className={`transition-opacity duration-700 ease-in-out ${
                  idx === activeIndex
                    ? "relative z-10 opacity-100 w-full h-auto block"
                    : "absolute inset-0 z-0 opacity-0 w-full h-full object-contain pointer-events-none"
                }`} 
              />
            ))}
          </div>

          {images.length > 1 && (
            <button 
              onClick={nextImage}
              className="shrink-0 touch-target flex items-center justify-center bg-background md:hover-surface text-foreground p-3 rounded-full shadow-sm border border-border tap-press focus-ring"
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-3 justify-center mt-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 focus-ring ${idx === activeIndex ? 'bg-primary scale-125' : 'bg-foreground/20 md:hover:bg-foreground/40'}`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* MOBILE PRESENTATION (Native Horizontal Scroll with Peek) */}
      <div className="md:hidden flex flex-col w-[100vw] relative left-1/2 -ml-[50vw] !pb-0 !pt-2">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 !pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {images.map((imgSrc, idx) => (
            <div key={idx} className="snap-center self-center shrink-0 w-[85vw] relative flex flex-col surface-card overflow-hidden shadow-xl z-[45]">
              {/* Image Content */}
              <Image 
                priority={idx === 0}
                src={imgSrc} 
                alt={`${title} screenshot ${idx + 1}`} 
                width={1920}
                height={1080}
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                sizes="85vw"
                className="w-full h-auto block" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
