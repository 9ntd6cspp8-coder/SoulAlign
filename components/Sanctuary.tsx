'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, CreditCard, Sparkles } from 'lucide-react';
import { t } from '@/lib/i18n';
import CardSelection from './CardSelection';
import CardReveal from './CardReveal';

interface SanctuaryProps {
  onBack: () => void;
}

export default function Sanctuary({ onBack }: SanctuaryProps) {
  const todayDrawCount = useStore((state) => state.todayDrawCount);
  const lastDrawDate = useStore((state) => state.lastDrawDate);
  const language = useStore((state) => state.language);
  const incrementDrawCount = useStore((state) => state.incrementDrawCount);
  const resetDailyDraw = useStore((state) => state.resetDailyDraw);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showCardSelection, setShowCardSelection] = useState(false);
  const [showCardReveal, setShowCardReveal] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);

  // Check if it's a new day and reset count
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (lastDrawDate !== today) {
      resetDailyDraw();
    }
  }, []);

  const handleEnterRitual = () => {
    const today = new Date().toISOString().split('T')[0];
    const currentCount = lastDrawDate === today ? todayDrawCount : 0;

    if (currentCount === 0) {
      // Free draw - go directly to card selection
      setShowCardSelection(true);
    } else {
      // Paid draw - show paywall
      setShowPaywall(true);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaywall(false);
    incrementDrawCount();
    setShowCardSelection(true);
  };

  const handleCardSelected = (cardId: number) => {
    setSelectedCardId(cardId);
    setShowCardSelection(false);
    setShowCardReveal(true);
  };

  if (showCardSelection) {
    return <CardSelection onCardSelected={handleCardSelected} onBack={onBack} />;
  }

  if (showCardReveal && selectedCardId !== null) {
    return <CardReveal cardId={selectedCardId} onBack={onBack} />;
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mb-6 flex items-center gap-2 text-purple-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          {t(language, 'cardReveal.backToDashboard')}
        </motion.button>

        {/* Sanctuary Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-16 h-16 text-purple-400" />
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">{t(language, 'sanctuary.title')}</h1>
          <p className="text-purple-200">{t(language, 'sanctuary.subtitle')}</p>
        </motion.div>

        {/* Ritual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl"
        >
          <div className="text-center space-y-6">
            <p className="text-purple-100 text-lg leading-relaxed">
              {t(language, 'sanctuary.welcome')}
            </p>

            {todayDrawCount > 0 && (
              <div className="bg-purple-500/20 border border-purple-400/30 rounded-lg p-4">
                <p className="text-purple-200 text-sm">
                  {t(language, 'sanctuary.alreadyDrawn', { count: todayDrawCount })}
                </p>
              </div>
            )}

            <motion.button
              onClick={handleEnterRitual}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              {t(language, 'sanctuary.beginRitual')}
            </motion.button>
          </div>
        </motion.div>

        {/* Paywall Modal */}
        <AnimatePresence>
          {showPaywall && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowPaywall(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
              >
                <div className="text-center space-y-6">
                  <Lock className="w-16 h-16 text-yellow-400 mx-auto" />
                  <h2 className="text-3xl font-bold text-white">{t(language, 'sanctuary.unlockReading')}</h2>
                  <p className="text-purple-200">
                    {t(language, 'sanctuary.continueJourney')}
                  </p>
                  <div className="bg-white/10 rounded-lg p-6 border border-white/20">
                    <p className="text-4xl font-bold text-white mb-2">$1.00</p>
                    <p className="text-purple-200 text-sm">{t(language, 'sanctuary.oneTimePayment')}</p>
                  </div>
                  <motion.button
                    onClick={handlePaymentSuccess}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <CreditCard className="w-5 h-5" />
                    {t(language, 'sanctuary.simulatePayment')}
                  </motion.button>
                  <button
                    onClick={() => setShowPaywall(false)}
                    className="text-purple-300 hover:text-white transition-colors text-sm"
                  >
                    {t(language, 'sanctuary.maybeLater')}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

