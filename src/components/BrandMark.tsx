interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl';

  const bg =
    variant === 'light'
      ? 'bg-[#0B0C09] border-[#EECC1D] text-[#EECC1D]'
      : 'bg-[#0B0C09] border-[#EECC1D] text-[#EECC1D]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span
        className={`w-5 h-1 rounded-full bg-[#2E8B52] mb-0.5 ${
          size === 'sm' ? 'w-4' : size === 'lg' ? 'w-7' : 'w-5'
        }`}
      />
      <span
        className={`font-display leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-[11px] sm:text-[12px]'
        }`}
      >
        SFLC
      </span>
    </span>
  );
}
