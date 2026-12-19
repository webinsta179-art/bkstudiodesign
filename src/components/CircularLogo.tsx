import {STUDIO_INFO} from '../data/studioData';

interface CircularLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function CircularLogo({size = 'md'}: CircularLogoProps) {
  const sizeClass =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11';

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[#F5F9FD] border-2 border-[#B89242] ring-2 ring-[#16429E]/15 shadow-sm shrink-0 ${sizeClass}`}
    >
      <img
        src={STUDIO_INFO.logoUrl}
        alt="BK Design Studio Gold Emblem"
        className="w-full h-full object-contain p-1 scale-110"
      />
    </span>
  );
}
