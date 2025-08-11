import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Heart, Download } from 'lucide-react';

interface Photo {
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface PhotoGalleryProps {
  photos: (string | Photo)[];
  title?: string;
  subtitle?: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, title, subtitle }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [liked, setLiked] = useState<Set<number>>(new Set());
  
  // Convert photos to consistent format
  const normalizedPhotos: Photo[] = photos.map(photo => 
    typeof photo === 'string' ? { src: photo } : photo
  );

  // Preload images
  useEffect(() => {
    normalizedPhotos.forEach((photo, index) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(index));
      };
      img.src = photo.src;
    });
  }, [normalizedPhotos]);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
    document.body.style.overflow = 'unset';
  };

  const nextPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % normalizedPhotos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex(
        selectedPhotoIndex === 0 ? normalizedPhotos.length - 1 : selectedPhotoIndex - 1
      );
    }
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

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex !== null) {
        switch (e.key) {
          case 'Escape':
            closeLightbox();
            break;
          case 'ArrowRight':
            nextPhoto();
            break;
          case 'ArrowLeft':
            prevPhoto();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex]);

  return (
    <>
      {/* Gallery Header */}
      {(title || subtitle) && (
        <div className="text-center mb-8">
          {title && (
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-3">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Masonry Grid Gallery */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 px-4">
        {normalizedPhotos.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: loadedImages.has(index) ? 1 : 0,
              scale: loadedImages.has(index) ? 1 : 0.9
            }}
            transition={{ 
              duration: 0.4,
              delay: index * 0.05,
              ease: "easeOut"
            }}
            className="break-inside-avoid relative group cursor-pointer"
            onClick={() => openLightbox(index)}
          >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              {!loadedImages.has(index) && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse" />
              )}
              
              <img
                src={photo.src}
                alt={photo.alt || `Photo ${index + 1}`}
                className="w-full h-auto object-cover"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ZoomIn className="w-5 h-5" />
                      <span className="text-sm font-medium">Ver foto</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(index);
                      }}
                      className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          liked.has(index) ? 'fill-red-500 text-red-500' : 'text-white'
                        }`}
                      />
                    </button>
                  </div>
                  {photo.caption && (
                    <p className="text-sm mt-2 line-clamp-2">{photo.caption}</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Counter */}
            <div className="absolute top-4 left-4 z-50 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm">
              {selectedPhotoIndex + 1} / {normalizedPhotos.length}
            </div>

            {/* Main Image */}
            <div className="h-full w-full flex items-center justify-center p-4 md:p-12">
              <motion.img
                key={selectedPhotoIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                src={normalizedPhotos[selectedPhotoIndex].src}
                alt={normalizedPhotos[selectedPhotoIndex].alt || `Photo ${selectedPhotoIndex + 1}`}
                className="max-h-full max-w-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Bottom Bar with Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <div className="max-w-4xl mx-auto">
                {normalizedPhotos[selectedPhotoIndex].caption && (
                  <p className="text-white text-center mb-4">
                    {normalizedPhotos[selectedPhotoIndex].caption}
                  </p>
                )}
                <div className="flex items-center justify-center space-x-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(selectedPhotoIndex);
                    }}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors text-white"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        liked.has(selectedPhotoIndex) ? 'fill-red-500 text-red-500' : ''
                      }`}
                    />
                    <span className="text-sm">
                      {liked.has(selectedPhotoIndex) ? 'Me gusta' : 'Me gusta'}
                    </span>
                  </button>
                  <a
                    href={normalizedPhotos[selectedPhotoIndex].src}
                    download={`photo-${selectedPhotoIndex + 1}.jpg`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors text-white"
                  >
                    <Download className="w-5 h-5" />
                    <span className="text-sm">Descargar</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Touch/Swipe Support for Mobile */}
            <div 
              className="absolute inset-0 md:hidden"
              onTouchStart={(e) => {
                const touch = e.touches[0];
                const startX = touch.clientX;
                
                const handleTouchEnd = (endEvent: TouchEvent) => {
                  const endTouch = endEvent.changedTouches[0];
                  const endX = endTouch.clientX;
                  const diff = startX - endX;
                  
                  if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                      nextPhoto();
                    } else {
                      prevPhoto();
                    }
                  }
                  
                  document.removeEventListener('touchend', handleTouchEnd);
                };
                
                document.addEventListener('touchend', handleTouchEnd);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoGallery;