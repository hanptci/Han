import React from 'react';
import { CreditCard as CardType } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface CardVisualProps {
  card: CardType;
  selected?: boolean;
  onClick?: () => void;
  compact?: boolean;
}

const CardVisual: React.FC<CardVisualProps> = ({ card, selected, onClick, compact }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative rounded-xl text-white shadow-lg overflow-hidden transition-transform duration-300 ${
        compact ? 'w-32 h-20 shrink-0' : 'w-full h-48'
      } ${selected ? 'ring-4 ring-brand-500 ring-offset-2 scale-[1.02]' : ''} ${
        onClick ? 'cursor-pointer active:scale-95' : ''
      }`}
      style={{
        background: card.imageColor
      }}
    >
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-black opacity-10 rounded-full -ml-8 -mb-8 blur-lg"></div>

      <div className={`flex flex-col h-full justify-between p-4 ${compact ? 'p-2' : ''}`}>
        <div className="flex justify-between items-start">
          <span className={`font-bold tracking-wider opacity-90 ${compact ? 'text-xs' : 'text-sm'}`}>
            {card.bank}
          </span>
          {selected && !compact && <CheckCircle2 className="text-white drop-shadow-md" />}
        </div>
        
        <div className="flex flex-col">
          <span className={`font-bold truncate ${compact ? 'text-sm' : 'text-xl mb-1'}`}>
            {card.name}
          </span>
          {!compact && (
            <div className="flex justify-between items-end mt-2">
              <span className="text-xs opacity-75">**** 8888</span>
              <div className="flex items-center gap-1">
                <span className="bg-white/20 px-2 py-0.5 rounded text-xs backdrop-blur-sm">
                  回饋 {card.maxReward}%
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardVisual;