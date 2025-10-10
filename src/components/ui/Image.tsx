import React, { useState } from 'react';
import { getOptimizedImageUrl } from '../../utils/images';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  transformations?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'jpg' | 'png';
    crop?: 'maintain_ratio' | 'force' | 'at_least' | 'at_max';
  };
}

export function Image({ 
  src, 
  alt, 
  fallback, 
  className = '', 
  transformations = {},
  ...props 
}: ImageProps) {
  const [imgSrc, setImgSrc] = useState(() => {
    // Apply ImageKit transformations if provided
    return Object.keys(transformations).length > 0 
      ? getOptimizedImageUrl(src, transformations)
      : src;
  });
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleError = () => {
    if (fallback && imgSrc !== fallback) {
      setImgSrc(fallback);
    } else {
      setHasError(true);
    }
    setIsLoading(false);
  };

  const handleLoad = () => {
    setHasError(false);
    setIsLoading(false);
  };

  if (hasError || !imgSrc) {
    return (
      <div 
        className={`bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center ${className}`}
        style={{ minHeight: '200px' }}
        {...props}
      >
        <div className="text-center text-blue-600">
          <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-medium">{alt}</p>
          <p className="text-xs opacity-75">Image placeholder</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded flex items-center justify-center">
          <div className="text-gray-400 text-sm">Loading...</div>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 w-full h-full object-cover`}
        onError={handleError}
        onLoad={handleLoad}
        {...props}
      />
    </div>
  );
}