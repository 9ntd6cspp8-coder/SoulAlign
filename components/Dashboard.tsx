'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Sun, Target } from 'lucide-react';
import { t } from '@/lib/i18n';
import Sanctuary from './Sanctuary';

export default function Dashboard() {
  const profile = useStore((state) => state.profile);
  const dailyReading = useStore((state) => state.dailyReading);
  const setDailyReading = useStore((state) => state.setDailyReading);
  const language = useStore((state) => state.language);
  const [loading, setLoading] = useState(false);
  const [showSanctuary, setShowSanctuary] = useState(false);

  useEffect(() => {
    // Fetch daily reading if not already loaded for today
    const today = new Date().toISOString().split('T')[0];
    if (!dailyReading || dailyReading.date !== today) {
      fetchDailyReading();
    }
  }, []);

  const fetchDailyReading = async () => {
    if (!profile?.westernSign) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/daily-general', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sign: profile.westernSign, language }),
      });

      if (response.ok) {
        const data = await response.json();
        setDailyReading(data);
      }
    } catch (error) {
      console.error('Error fetching daily reading:', error);
    } finally {
      setLoading(false);
    }
  };

  if (showSanctuary) {
    return <Sanctuary onBack={() => setShowSanctuary(false)} />;
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-white mb-2">{t(language, 'dashboard.welcomeBack')}</h1>
          <p className="text-purple-200 text-lg">
            {profile?.westernSign} • {profile?.chineseSign}
          </p>
        </motion.div>

        {/* Cosmic Weather Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 mb-6 border border-white/20 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <Sun className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">{t(language, 'dashboard.cosmicWeather')}</h2>
          </div>
          {loading ? (
            <div className="text-purple-200">{language === 'zh' ? '正在读取宇宙信息...' : 'Reading the cosmos...'}</div>
          ) : dailyReading ? (
            <div className="space-y-4">
              <p className="text-purple-100 text-lg leading-relaxed">
                {dailyReading.energySummary}
              </p>
              <div className="flex items-start gap-3 pt-4 border-t border-white/10">
                <Target className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-purple-300 mb-1">{t(language, 'dashboard.actionItem')}</p>
                  <p className="text-white">{dailyReading.actionItem}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-purple-200">{language === 'zh' ? '无法加载宇宙天气' : 'Unable to load cosmic weather'}</p>
          )}
        </motion.div>

        {/* Enter Sanctuary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            onClick={() => setShowSanctuary(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <Sparkles className="w-5 h-5" />
            {t(language, 'dashboard.enterSanctuary')}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Personality Traits */}
        {profile?.personalityAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-xl font-bold text-white mb-4">{t(language, 'dashboard.cosmicProfile')}</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-semibold text-purple-300 mb-2">{t(language, 'dashboard.traits')}</p>
                <ul className="space-y-1">
                  {profile.personalityAnalysis.traits.map((trait, i) => (
                    <li key={i} className="text-purple-100 text-sm">• {trait}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-300 mb-2">{t(language, 'dashboard.strengths')}</p>
                <ul className="space-y-1">
                  {profile.personalityAnalysis.strengths.map((strength, i) => (
                    <li key={i} className="text-green-100 text-sm">• {strength}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-300 mb-2">{t(language, 'dashboard.growthAreas')}</p>
                <ul className="space-y-1">
                  {profile.personalityAnalysis.softWeaknesses.map((weakness, i) => (
                    <li key={i} className="text-amber-100 text-sm">• {weakness}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

