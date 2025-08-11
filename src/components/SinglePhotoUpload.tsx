import React, { useState } from 'react';
import { Upload, X, Loader2, Camera, Image as ImageIcon } from 'lucide-react';
import PhotoUpload from './PhotoUpload';

interface SinglePhotoUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
}

const SinglePhotoUpload: React.FC<SinglePhotoUploadProps> = ({
  value,
  onChange,
  label,
  placeholder = "URL de la foto"
}) => {
  const [showUpload, setShowUpload] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const handleUpload = (url: string) => {
    onChange(url);
    setInputValue(url);
    setShowUpload(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm text-gray-600 mb-1">{label}</label>
      )}
      
      {/* Preview if URL exists - Skip if no label (parent shows preview) */}
      {value && label && (
        <div className="mb-3">
          <img 
            src={value} 
            alt="Preview" 
            className="h-32 w-32 object-cover rounded-lg shadow-md"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      <div className="flex items-center space-x-2">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
        />
        <button
          type="button"
          onClick={() => setShowUpload(!showUpload)}
          className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 flex items-center space-x-2"
        >
          <Camera className="w-4 h-4" />
          <span>Subir</span>
        </button>
      </div>

      {/* Upload component */}
      {showUpload && (
        <div className="mt-3">
          <PhotoUpload
            onUpload={handleUpload}
            className="max-w-sm"
          />
        </div>
      )}
    </div>
  );
};

export default SinglePhotoUpload;