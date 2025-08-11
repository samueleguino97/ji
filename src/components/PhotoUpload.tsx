import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PhotoUploadProps {
  onUpload: (url: string) => void;
  onError?: (error: string) => void;
  maxSize?: number; // in MB
  accept?: string;
  className?: string;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({
  onUpload,
  onError,
  maxSize = 10,
  accept = "image/jpeg,image/png,image/gif,image/webp",
  className = ""
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      const errorMsg = "Solo se permiten archivos JPEG, PNG, GIF y WebP";
      setError(errorMsg);
      onError?.(errorMsg);
      return;
    }

    // Validate file size
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      const errorMsg = `El archivo es muy grande. Máximo ${maxSize}MB`;
      setError(errorMsg);
      onError?.(errorMsg);
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        onUpload(data.url);
        // Keep preview to show success
        setTimeout(() => {
          setPreview(null);
        }, 2000);
      } else {
        throw new Error(data.message || 'Error al subir la foto');
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error al subir la foto';
      setError(errorMsg);
      onError?.(errorMsg);
      setPreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer
          transition-all duration-200
          ${dragActive ? 'border-gold-500 bg-gold-50' : 'border-gray-300 hover:border-gray-400'}
          ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
          disabled={isUploading}
        />

        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative"
            >
              <img
                src={preview}
                alt="Preview"
                className="max-h-48 mx-auto rounded-lg shadow-lg"
              />
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-4"
            >
              {isUploading ? (
                <Loader2 className="w-12 h-12 mx-auto text-gold-500 animate-spin" />
              ) : (
                <>
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-sm text-gray-600">
                    Arrastra una foto aquí o haz clic para seleccionar
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    JPEG, PNG, GIF o WebP • Máximo {maxSize}MB
                  </p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2"
          >
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Multiple photo upload component
interface MultiPhotoUploadProps {
  photos: string[];
  onChange: (photos: string[]) => void;
  maxPhotos?: number;
}

export const MultiPhotoUpload: React.FC<MultiPhotoUploadProps> = ({
  photos,
  onChange,
  maxPhotos = 12
}) => {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleUpload = (url: string) => {
    if (photos.length < maxPhotos) {
      onChange([...photos, url]);
    }
  };

  const handleDelete = async (url: string, index: number) => {
    setIsDeleting(url);
    try {
      // Try to delete from R2 (ignore errors for external URLs)
      await fetch('/api/upload/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
    } catch (error) {
      console.log('Could not delete from R2, might be external URL');
    }
    
    // Remove from list regardless
    const newPhotos = photos.filter((_, i) => i !== index);
    onChange(newPhotos);
    setIsDeleting(null);
  };

  return (
    <div className="space-y-4">
      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <motion.div
            key={`${photo}-${index}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative group aspect-square"
          >
            <img
              src={photo}
              alt={`Foto ${index + 1}`}
              className="w-full h-full object-cover rounded-lg shadow-md"
            />
            <button
              onClick={() => handleDelete(photo, index)}
              disabled={isDeleting === photo}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 
                       opacity-0 group-hover:opacity-100 transition-opacity
                       hover:bg-red-600 disabled:opacity-50"
            >
              {isDeleting === photo ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <X className="w-4 h-4" />
              )}
            </button>
            <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              {index + 1} / {maxPhotos}
            </div>
          </motion.div>
        ))}
        
        {/* Add Photo Button */}
        {photos.length < maxPhotos && (
          <PhotoUpload
            onUpload={handleUpload}
            className="h-full"
          />
        )}
      </div>

      {/* Photo count indicator */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-4 h-4" />
          <span>{photos.length} de {maxPhotos} fotos</span>
        </div>
        {photos.length === maxPhotos && (
          <p className="text-amber-600">Límite de fotos alcanzado</p>
        )}
      </div>
    </div>
  );
};

export default PhotoUpload;