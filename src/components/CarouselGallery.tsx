import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Heart, Maximize2 } from 'lucide-react';

interface Photo {
  src: string;
  alt?: string;
  caption?: string;
}

interface CarouselGalleryProps {
  photos: (string | Photo)[];
  title?: string;
  subtitle?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

const CarouselGallery: React.FC<CarouselGalleryProps> = ({ 
  photos, 
  title, 
  subtitle,
  autoPlay = true,
  autoPlayInterval = 4000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Convert photos to consistent format
  const normalizedPhotos: Photo[] = photos.map(photo => 
    typeof photo === 'string' ? { src: photo } : photo
  );

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && !isFullscreen) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % normalizedPhotos.length);
      }, autoPlayInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, isFullscreen, normalizedPhotos.length, autoPlayInterval]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % normalizedPhotos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? normalizedPhotos.length - 1 : prev - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleLike = (index: number) => {
    setLiked(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(index)) {
        newLiked.delete(index);
      } else {
        newLiked.add(index);
      }
      return newLiked;
    });
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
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

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  // Visible slides for preview
  const getVisibleSlides = () => {
    const slides = [];
    for (let i = -2; i <= 2; i++) {
      let index = currentIndex + i;
      if (index < 0) index = normalizedPhotos.length + index;
      if (index >= normalizedPhotos.length) index = index - normalizedPhotos.length;
      slides.push({ index, offset: i });
    }
    return slides;
  };

  return (
    <>
      {/* Gallery Header */}
      {(title || subtitle) && (
        <div className="text-center mb-8">
          {title && (
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-gray-800 mb-3"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 text-lg max-w-2xl mx-auto"
            >
              {subtitle}
            </motion.p>
          )}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-gold-500 mx-auto mt-4"
          />
        </div>
      )}

      {/* Main Carousel Container */}
      <div className="relative max-w-7xl mx-auto">
        {/* Main Display */}
        <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl shadow-2xl bg-gray-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={normalizedPhotos[currentIndex].src}
                alt={normalizedPhotos[currentIndex].alt || `Photo ${currentIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Caption and Actions */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-end justify-between">
                  <div className="flex-1">
                    {normalizedPhotos[currentIndex].caption && (
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-lg md:text-xl font-medium mb-2"
                      >
                        {normalizedPhotos[currentIndex].caption}
                      </motion.p>
                    )}
                    <p className="text-sm opacity-75">
                      {currentIndex + 1} de {normalizedPhotos.length}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleLike(currentIndex)}
                      className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
                    >
                      <Heart
                        className={`w-6 h-6 ${
                          liked.has(currentIndex) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-white'
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => setIsFullscreen(true)}
                      className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
                    >
                      <Maximize2 className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all group"
          >
            <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all group"
          >
            <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-6 relative">
          <div className="flex justify-center items-center space-x-2 md:space-x-4 px-12">
            {getVisibleSlides().map(({ index, offset }) => (
              <motion.button
                key={index}
                animate={{ 
                  scale: offset === 0 ? 1 : 0.8,
                  opacity: Math.abs(offset) === 2 ? 0.4 : Math.abs(offset) === 1 ? 0.7 : 1
                }}
                transition={{ duration: 0.3 }}
                onClick={() => goToSlide(index)}
                className={`relative overflow-hidden rounded-lg transition-all ${
                  offset === 0 
                    ? 'ring-4 ring-gold-500 shadow-xl' 
                    : 'hover:ring-2 hover:ring-gold-300'
                }`}
                style={{
                  width: offset === 0 ? '120px' : '80px',
                  height: offset === 0 ? '80px' : '60px'
                }}
              >
                <img
                  src={normalizedPhotos[index].src}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {liked.has(index) && (
                  <div className="absolute top-1 right-1">
                    <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center space-x-2 mt-6">
          {normalizedPhotos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                index === currentIndex
                  ? 'w-8 h-2 bg-gold-500 rounded-full'
                  : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            onClick={() => setIsFullscreen(false)}
          >
            <img
              src={normalizedPhotos[currentIndex].src}
              alt={normalizedPhotos[currentIndex].alt}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
            >
              ✕
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CarouselGallery;