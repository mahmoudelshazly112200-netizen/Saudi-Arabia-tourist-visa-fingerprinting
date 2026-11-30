import React, { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import { NashkaIcon } from './NashkaIcon';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#F4F8FC]',
  loading = 'eager',
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <>
          {!isLoaded && (
            <div
              aria-hidden="true"
              className="nashka-img-shimmer absolute inset-0 z-0 pointer-events-none"
            />
          )}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={loading}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              setHasError(true);
              setIsLoaded(true);
            }}
            className={`relative z-[1] ${className}`}
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#161A8D] to-[#10145F] text-white"
        >
          <NashkaIcon icon={Compass} size="lg" tone="gold" className="mb-2.5" />
          <span className="text-sm font-semibold text-[#C5E5FF]">
            {fallbackLabel || alt}
          </span>
        </div>
      )}
    </div>
  );
}
