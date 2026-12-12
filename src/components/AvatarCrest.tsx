import React from 'react';
import { Compass, Flame, Shield, Sparkles, Swords, Zap } from 'lucide-react';
import { AVATAR_OPTIONS } from '../data/games';

interface AvatarCrestProps {
  avatarId: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AvatarCrest: React.FC<AvatarCrestProps> = ({ avatarId, size = 'md' }) => {
  const option = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  const dims = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  const renderGlyph = () => {
    switch (option.id) {
      case 'nova':
        return <Zap className={iconSize} style={{ color: option.accent }} />;
      case 'prism':
        return <Sparkles className={iconSize} style={{ color: option.accent }} />;
      case 'ember':
        return <Flame className={iconSize} style={{ color: option.accent }} />;
      case 'cobalt':
        return <Shield className={iconSize} style={{ color: option.accent }} />;
      case 'specter':
        return <Compass className={iconSize} style={{ color: option.accent }} />;
      default:
        return <Swords className={iconSize} style={{ color: option.accent }} />;
    }
  };

  return (
    <div
      className={`${dims} rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-700/80 flex items-center justify-center shrink-0`}
      style={{ boxShadow: `inset 0 0 12px ${option.accent}24` }}
    >
      {renderGlyph()}
    </div>
  );
};
