import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({src, alt, title, className = ''}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E3ECF5] text-[#3B5270] p-6 text-center border border-[#C7D6E6] ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#1D4ED8]"
        >
          <rect x="4" y="6" width="28" height="24" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 22H32M15 6V30M24 14V22" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-display text-lg font-medium text-[#0F2442]">
          {title || 'BK Design Studio'}
        </span>
        <span className="mt-1 text-xs text-[#5B7391]">Interior Atelier Study</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
