import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

interface Slide {
  id: number;
  image: string;
  badgeKey?: string;
  titleKey?: string;
  subtitleKey?: string;
  fallbackBadge: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
}

export const HeroSlider: React.FC = () => {
  const { t } = useSchool();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      image:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80',
      badgeKey: 'welcome_badge',
      titleKey: 'hero_title',
      subtitleKey: 'hero_subtitle',
      fallbackBadge: 'Welcome to Peace Academy',
      fallbackTitle: 'Nurturing Visionary Leaders for Tomorrow',
      fallbackSubtitle: 'Peace Academy is a modern Islamic boarding school that provides a comprehensive education to students.',
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80',
      fallbackBadge: 'World-Class STEM & Tarbiyah Facilities',
      fallbackTitle: 'Pioneering Future-Ready Education',
      fallbackSubtitle: 'State-of-the-art classroom facilities, IT learning, and structured curricula preparing young minds.',
    },
    {
      id: 3,
      image:
        'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1920&q=80',
      fallbackBadge: 'Holistic Student Development',
      fallbackTitle: 'Empowering Mind, Body & Character',
      fallbackSubtitle: 'Disciplined boarding atmosphere, extracurricular sports, Quran memorization, and character building.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];
  const slideBadge = slide.badgeKey ? t(slide.badgeKey) : slide.fallbackBadge;
  const slideTitle = slide.titleKey ? t(slide.titleKey) : slide.fallbackTitle;
  const slideSubtitle = slide.subtitleKey ? t(slide.subtitleKey) : slide.fallbackSubtitle;

  return (
    <div id="hero-slider" className="relative w-full h-[520px] sm:h-[600px] lg:h-[650px] overflow-hidden bg-slate-950">
      {/* Background Image Container */}
      <div className="absolute inset-0">
        {slides.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt="Peace Academy Campus"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/20"></div>
          </div>
        ))}
      </div>

      {/* Content Layer */}
      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl text-white space-y-4 sm:space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{slideBadge}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif leading-[1.1] text-white tracking-tight drop-shadow-md">
            {slideTitle}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed max-w-xl font-sans">
            {slideSubtitle}
          </p>
        </div>
      </div>

      {/* Arrow Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white border border-slate-700/80 backdrop-blur-md transition-colors hidden sm:flex cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white border border-slate-700/80 backdrop-blur-md transition-colors hidden sm:flex cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((s, index) => (
          <button
            key={s.id}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              index === currentSlide ? 'w-8 bg-sky-400' : 'w-2.5 bg-slate-600 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
