import React, { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle = 'City Pooch Miami',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F5FA] via-[#ECEEF8] to-[#F9EBF3] text-[#1E2B7B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-[#D80076]/25 bg-white flex items-center justify-center mb-3 text-[#D80076]">
          <Scissors className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-medium text-[#1E2B7B]">{fallbackTitle}</span>
        <span className="text-xs text-slate-500 mt-1">1686 Coral Way · Miami</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAECEF] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
};
