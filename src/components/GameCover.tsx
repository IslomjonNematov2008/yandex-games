import React, { useState } from 'react';
import { GameItem } from '../types/game';

interface GameCoverProps {
  game: GameItem;
  className?: string;
}

const CustomSvgCover: React.FC<{ game: GameItem }> = ({ game }) => {
  switch (game.id) {
    case 'tic-tac-toe':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#131C33] to-[#1E1035] flex items-center justify-center p-6">
          <svg viewBox="0 0 160 120" className="w-full h-full max-w-[180px]" aria-hidden="true">
            <line x1="55" y1="12" x2="55" y2="108" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <line x1="105" y1="12" x2="105" y2="108" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="44" x2="142" y2="44" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="76" x2="142" y2="76" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <path d="M27 20 L43 36 M43 20 L27 36" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <path d="M72 52 L88 68 M88 52 L72 68" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <path d="M117 84 L133 100 M133 84 L117 100" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="80" cy="28" r="9" fill="none" stroke="#A855F7" strokeWidth="4" />
            <circle cx="35" cy="92" r="9" fill="none" stroke="#A855F7" strokeWidth="4" />
            <line x1="25" y1="18" x2="135" y2="102" stroke="#F97316" strokeWidth="2.5" strokeDasharray="4 4" />
          </svg>
        </div>
      );
    case 'rock-paper-scissors':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#121324] via-[#1C142B] to-[#281512] flex items-center justify-center p-6">
          <svg viewBox="0 0 180 120" className="w-full h-full max-w-[190px]" aria-hidden="true">
            <rect x="20" y="34" width="38" height="52" rx="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="39" cy="60" r="10" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2" />
            <rect x="71" y="24" width="38" height="56" rx="9" fill="#0F172A" stroke="#A855F7" strokeWidth="2.5" />
            <line x1="81" y1="42" x2="99" y2="42" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="81" y1="52" x2="99" y2="52" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="81" y1="62" x2="93" y2="62" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="122" y="34" width="38" height="52" rx="9" fill="#0F172A" stroke="#F97316" strokeWidth="2.5" />
            <path d="M133 50 L149 70 M149 50 L133 70" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'number-puzzle':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0A1424] via-[#0F1B33] to-[#111827] flex items-center justify-center p-6">
          <svg viewBox="0 0 160 120" className="w-full h-full max-w-[175px]" aria-hidden="true">
            <rect x="28" y="16" width="30" height="26" rx="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <rect x="65" y="16" width="30" height="26" rx="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <rect x="102" y="16" width="30" height="26" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <rect x="28" y="48" width="30" height="26" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <rect x="65" y="48" width="30" height="26" rx="5" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="2" />
            <rect x="102" y="48" width="30" height="26" rx="5" fill="#1E293B" stroke="#A855F7" strokeWidth="2" />
            <rect x="28" y="80" width="30" height="26" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <rect x="65" y="80" width="30" height="26" rx="5" fill="#1E293B" stroke="#F97316" strokeWidth="2" />
            <rect x="102" y="80" width="30" height="26" rx="5" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </div>
      );
    case 'click-challenge':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#191012] via-[#1B1324] to-[#0B1220] flex items-center justify-center p-6">
          <svg viewBox="0 0 160 120" className="w-full h-full max-w-[175px]" aria-hidden="true">
            <circle cx="80" cy="60" r="42" fill="none" stroke="#F97316" strokeOpacity="0.25" strokeWidth="2" />
            <circle cx="80" cy="60" r="28" fill="none" stroke="#F97316" strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="80" cy="60" r="14" fill="#F97316" />
            <circle cx="80" cy="60" r="5" fill="#FFF7ED" />
            <line x1="80" y1="10" x2="80" y2="26" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="80" y1="94" x2="80" y2="110" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="60" x2="44" y2="60" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="116" y1="60" x2="132" y2="60" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#091224] via-[#131936] to-[#1A102B] flex items-center justify-center p-6">
          <svg viewBox="0 0 160 120" className="w-full h-full max-w-[175px]" aria-hidden="true">
            <rect x="20" y="18" width="26" height="10" rx="3" fill="#A855F7" />
            <rect x="52" y="18" width="26" height="10" rx="3" fill="#A855F7" />
            <rect x="84" y="18" width="26" height="10" rx="3" fill="#38BDF8" />
            <rect x="116" y="18" width="26" height="10" rx="3" fill="#A855F7" />
            <rect x="20" y="34" width="26" height="10" rx="3" fill="#38BDF8" />
            <rect x="52" y="34" width="26" height="10" rx="3" fill="#F97316" />
            <rect x="116" y="34" width="26" height="10" rx="3" fill="#38BDF8" />
            <circle cx="88" cy="68" r="6" fill="#F97316" />
            <rect x="54" y="96" width="52" height="8" rx="4" fill="#38BDF8" />
          </svg>
        </div>
      );
  }
};

export const GameCover: React.FC<GameCoverProps> = ({ game, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (game.coverImage && !imgError) {
    return (
      <img
        src={game.coverImage}
        alt={game.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return <CustomSvgCover game={game} />;
};
