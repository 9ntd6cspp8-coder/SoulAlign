'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Palette, Lightbulb, Gift } from 'lucide-react';
import { t } from '@/lib/i18n';

interface CardRevealProps {
  cardId: number;
  onBack: () => void;
}

export default function CardReveal({ cardId, onBack }: CardRevealProps) {
  const profile = useStore((state) => state.profile);
  const language = useStore((state) => state.language);
  const setCardReading = useStore((state) => state.setCardReading);
  const [loading, setLoading] = useState(true);
  const [reading, setReading] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCardReading();
  }, []);

  const fetchCardReading = async () => {
    if (!profile?.westernSign) {
      setError('Profile not found');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/card-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId,
          sign: profile.westernSign,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate reading');
      }

      const data = await response.json();
      setReading(data);
      setCardReading(data);
    } catch (err) {
      setError('Failed to load reading');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-center"
        >
          <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
          <p className="text-purple-200">{t(language, 'cardReveal.readingCards')}</p>
        </motion.div>
      </div>
    );
  }

  if (error || !reading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error || (language === 'zh' ? '加载解读失败' : 'Failed to load reading')}</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            {language === 'zh' ? '返回' : 'Go Back'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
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

        {/* Card Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Card Display */}
          <div className="text-center">
            <motion.div
              initial={{ rotateY: 180 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block"
            >
              <div className="bg-gradient-to-br from-purple-800 to-indigo-900 rounded-2xl p-8 border-2 border-purple-400 shadow-2xl max-w-sm mx-auto">
                <Sparkles className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">{reading.cardName}</h2>
                <p className="text-purple-200">Card #{reading.cardId + 1}</p>
              </div>
            </motion.div>
          </div>

          {/* Reading Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl space-y-6"
          >
            {/* Fortune */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h3 className="text-2xl font-bold text-white">{t(language, 'cardReveal.yourFortune')}</h3>
              </div>
              <p className="text-purple-100 text-lg leading-relaxed">{reading.fortune}</p>
            </div>

            {/* Advice */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">{t(language, 'cardReveal.guidance')}</h3>
              </div>
              <p className="text-purple-100 text-lg leading-relaxed">{reading.advice}</p>
            </div>

            {/* Lucky Color */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <Palette className="w-6 h-6 text-pink-400" />
                <h3 className="text-2xl font-bold text-white">{t(language, 'cardReveal.luckyColor')}</h3>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full border-2 border-white/30 shadow-lg"
                  style={{
                    backgroundColor: reading.luckyColor.toLowerCase() || '#9333ea',
                  }}
                />
                <p className="text-purple-100 text-lg font-semibold capitalize">
                  {reading.luckyColor}
                </p>
              </div>
            </div>

            {/* Surprise */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-6 border-t border-white/10 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-lg p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <Gift className="w-6 h-6 text-orange-400" />
                <h3 className="text-2xl font-bold text-white">{t(language, 'cardReveal.surpriseMessage')}</h3>
              </div>
              <p className="text-purple-100 text-lg leading-relaxed italic">
                {reading.surprise}
              </p>
            </motion.div>
          </motion.div>

          {/* Action Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg"
            >
              {t(language, 'cardReveal.returnDashboard')}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

