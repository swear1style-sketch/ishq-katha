interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Bespoke Jaipur Royal Crest & Couture Wordmark for Ishq Katha.
 * Combines a hand-drawn lotus-jharokha emblem with Cinzel tracked typography.
 */
export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FAF6EE]' : 'text-[#08232A]';
  const subColor = variant === 'light' ? 'text-[#DFC07D]' : 'text-[#0E4B53]';
  const strokeGold = variant === 'light' ? '#DFC07D' : '#C69C4D';
  const strokeAccent = variant === 'light' ? '#FAF6EE' : '#0E4B53';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none">
      {/* Bespoke Jharokha-Lotus Filigree Crest */}
      <svg
        viewBox="0 0 40 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${
          compact ? 'w-6 h-7 sm:w-7 sm:h-8' : 'w-8 h-9 sm:w-9 sm:h-10'
        } flex-shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
      >
        {/* Outer Mughal Cusped Arch */}
        <path
          d="M20 3C15.5 7.5 8 11.5 8 20V38.5C8 40.433 9.567 42 11.5 42H28.5C30.433 42 32 40.433 32 38.5V20C32 11.5 24.5 7.5 20 3Z"
          stroke={strokeGold}
          strokeWidth="1.35"
        />
        {/* Inner Filigree Arch */}
        <path
          d="M20 7.5C16.8 10.8 11.5 14 11.5 20.5V38H28.5V20.5C28.5 14 23.2 10.8 20 7.5Z"
          stroke={strokeAccent}
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        {/* Royal Padma (Lotus) & Bindu Motif */}
        <path
          d="M20 15C18.2 18.2 16.5 20.8 16.5 23.2C16.5 25.2 18.1 26.8 20 26.8C21.9 26.8 23.5 25.2 23.5 23.2C23.5 20.8 21.8 18.2 20 15Z"
          stroke={strokeGold}
          strokeWidth="1.2"
        />
        <path
          d="M14.2 24.2C15.4 26.8 17.5 28.4 20 28.4C22.5 28.4 24.6 26.8 25.8 24.2"
          stroke={strokeAccent}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Crown Diamond Bindu */}
        <path d="M20 10.2L21.5 11.8L20 13.4L18.5 11.8L20 10.2Z" fill={strokeGold} />
        {/* Stem Base */}
        <path
          d="M20 28.5V34.5M16.5 34.5H23.5"
          stroke={strokeGold}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {/* Couture Wordmark */}
      <div className="flex flex-col items-start leading-none">
        <span
          className={`font-crest ${
            compact
              ? 'text-[14px] sm:text-lg tracking-[0.16em] sm:tracking-[0.22em]'
              : 'text-lg sm:text-[21px] tracking-[0.22em]'
          } font-medium uppercase transition-colors duration-300 ${textColor}`}
        >
          Ishq Katha
        </span>
        <span
          className={`text-[7.5px] sm:text-[9px] tracking-[0.24em] sm:tracking-[0.34em] uppercase mt-1 transition-colors duration-300 ${subColor}`}
        >
          Jaipur Atelier
        </span>
      </div>
    </div>
  );
}
