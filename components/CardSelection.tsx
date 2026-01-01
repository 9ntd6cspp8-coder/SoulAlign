'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { t } from '@/lib/i18n';

interface CardSelectionProps {
  onCardSelected: (cardId: number) => void;
  onBack: () => void;
}

export default function CardSelection({ onCardSelected, onBack }: CardSelectionProps) {
  const language = useStore((state) => state.language);
  const [canSelect, setCanSelect] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  
  // Generate 3 random card IDs once when component mounts
  const cardIds = useMemo(() => {
    return Array.from({ length: 3 }, () => Math.floor(Math.random() * 22));
  }, []);

  useEffect(() => {
    // 5-second mandatory wait
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanSelect(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCardClick = (cardId: number, index: number) => {
    if (!canSelect || selectedCard !== null) return;
    setSelectedCard(index);
    setTimeout(() => {
      onCardSelected(cardId);
    }, 500);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mb-6 flex items-center gap-2 text-purple-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          {t(language, 'cardSelection.back')}
        </motion.button>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-4">{t(language, 'cardSelection.chooseCard')}</h2>
          {!canSelect ? (
            <div className="space-y-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block"
              >
                <p className="text-purple-200 text-lg">{t(language, 'cardSelection.breathe')}</p>
              </motion.div>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl font-bold text-purple-400"
              >
                {countdown}
              </motion.div>
            </div>
          ) : (
            <p className="text-green-400 text-lg">{t(language, 'cardSelection.nowSelect')}</p>
          )}
        </motion.div>

        {/* Card Grid */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
          {cardIds.map((cardId, index) => {
            const isSelected = selectedCard === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: isSelected ? 1.1 : 1,
                }}
                transition={{ delay: index * 0.1 }}
                whileHover={canSelect && !isSelected ? { scale: 1.05, y: -10 } : {}}
                whileTap={canSelect ? { scale: 0.95 } : {}}
                onClick={() => handleCardClick(cardId, index)}
                className={`
                  aspect-[2/3] bg-gradient-to-br from-purple-800 to-indigo-900 
                  rounded-xl border-2 cursor-pointer
                  ${canSelect && !isSelected ? 'border-purple-400 hover:border-purple-300' : 'border-white/20'}
                  ${isSelected ? 'border-yellow-400 ring-4 ring-yellow-400/50' : ''}
                  ${!canSelect ? 'cursor-wait opacity-60' : ''}
                  flex items-center justify-center
                  shadow-2xl transition-all
                `}
              >
                {isSelected ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="text-center"
                  >
                    <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
                    <p className="text-white font-semibold">{t(language, 'cardSelection.selected')}</p>
                  </motion.div>
                ) : (
                  <div className="text-center">
                    <motion.div
                      animate={canSelect ? {} : { 
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="w-8 h-8 text-purple-300 mx-auto" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Breathing Animation Indicator */}
        {!canSelect && (
          <motion.div
            className="mt-8 text-center"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <p className="text-purple-300 text-sm">{t(language, 'cardSelection.focusEnergy')}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

