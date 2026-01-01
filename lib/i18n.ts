// Internationalization translations

export type Language = 'en' | 'zh';

export const translations = {
  en: {
    onboarding: {
      title: 'SoulAlign',
      subtitle: 'Discover your cosmic path',
      gender: 'Gender',
      dateOfBirth: 'Date of Birth',
      timeOfBirth: 'Time of Birth',
      birthLocation: 'Birth Location',
      language: 'Language',
      selectGender: 'Select...',
      selectLanguage: 'Select Language...',
      placeholderLocation: 'City, Country',
      beginJourney: 'Begin Journey',
      readingStars: 'Reading the stars...',
      error: 'Something went wrong. Please try again.',
    },
    dashboard: {
      welcomeBack: 'Welcome back',
      cosmicWeather: 'Cosmic Weather',
      actionItem: 'Action Item',
      enterSanctuary: 'Enter Sanctuary',
      cosmicProfile: 'Your Cosmic Profile',
      traits: 'Traits',
      strengths: 'Strengths',
      growthAreas: 'Growth Areas',
    },
    sanctuary: {
      title: 'The Sanctuary',
      subtitle: 'A sacred space for your daily reading',
      welcome: 'Welcome to your sacred space. Here, you can draw a card and receive guidance for your day. Your first reading is free.',
      alreadyDrawn: "You've already drawn {count} card{plural} today.",
      beginRitual: 'Begin Ritual',
      unlockReading: 'Unlock Another Reading',
      continueJourney: 'Continue your journey with another card reading for today.',
      oneTimePayment: 'One-time payment',
      simulatePayment: 'Simulate Payment',
      maybeLater: 'Maybe later',
    },
    cardSelection: {
      chooseCard: 'Choose Your Card',
      breathe: 'Breathe deeply...',
      nowSelect: 'Now, select your card',
      focusEnergy: 'Focus your energy...',
      selected: 'Selected',
      back: 'Back',
    },
    cardReveal: {
      yourFortune: 'Your Fortune',
      guidance: 'Guidance',
      luckyColor: 'Lucky Color',
      surpriseMessage: 'Surprise Message',
      returnDashboard: 'Return to Dashboard',
      readingCards: 'Reading your cards...',
      backToDashboard: 'Back to Dashboard',
    },
  },
  zh: {
    onboarding: {
      title: '灵魂对齐',
      subtitle: '发现你的宇宙之路',
      gender: '性别',
      dateOfBirth: '出生日期',
      timeOfBirth: '出生时间',
      birthLocation: '出生地点',
      language: '语言',
      selectGender: '请选择...',
      selectLanguage: '请选择语言...',
      placeholderLocation: '城市, 国家',
      beginJourney: '开始旅程',
      readingStars: '正在解读星象...',
      error: '出错了，请重试。',
    },
    dashboard: {
      welcomeBack: '欢迎回来',
      cosmicWeather: '宇宙天气',
      actionItem: '行动建议',
      enterSanctuary: '进入圣所',
      cosmicProfile: '你的宇宙档案',
      traits: '特质',
      strengths: '优势',
      growthAreas: '成长领域',
    },
    sanctuary: {
      title: '圣所',
      subtitle: '你每日阅读的神圣空间',
      welcome: '欢迎来到你的神圣空间。在这里，你可以抽取一张卡片并获得今日指引。首次阅读免费。',
      alreadyDrawn: '你今天已经抽取了 {count} 张卡片。',
      beginRitual: '开始仪式',
      unlockReading: '解锁另一次阅读',
      continueJourney: '继续你的旅程，进行今日的另一次卡片阅读。',
      oneTimePayment: '一次性付款',
      simulatePayment: '模拟支付',
      maybeLater: '稍后再说',
    },
    cardSelection: {
      chooseCard: '选择你的卡片',
      breathe: '深呼吸...',
      nowSelect: '现在，选择你的卡片',
      focusEnergy: '集中你的能量...',
      selected: '已选择',
      back: '返回',
    },
    cardReveal: {
      yourFortune: '你的运势',
      guidance: '指引',
      luckyColor: '幸运颜色',
      surpriseMessage: '惊喜消息',
      returnDashboard: '返回仪表板',
      readingCards: '正在解读你的卡片...',
      backToDashboard: '返回仪表板',
    },
  },
};

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      // Fallback to English if translation not found
      value = translations.en;
      for (const k2 of keys) {
        value = value?.[k2];
      }
      break;
    }
  }
  
  return typeof value === 'string' ? value : key;
}

export function t(lang: Language, key: string, params?: Record<string, string | number>): string {
  let text = getTranslation(lang, key);
  
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      // Handle pluralization
      if (k === 'count' && typeof v === 'number') {
        text = text.replace(/\{plural\}/g, v !== 1 ? 's' : '');
      }
    });
  }
  
  return text;
}

