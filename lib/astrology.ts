// Utility functions for astrology calculations

export interface BirthData {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string;
  gender: string;
}

export interface AstrologySigns {
  westernSign: string;
  chineseSign: string;
  element: string;
}

// Calculate Western Zodiac Sign
export function getWesternSign(month: number, day: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

// Calculate Chinese Zodiac Sign
export function getChineseSign(year: number): string {
  const signs = [
    'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
    'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'
  ];
  return signs[(year - 1900) % 12];
}

// Calculate astrology signs from birth data
export function calculateSigns(birthData: BirthData): AstrologySigns {
  // Validate date format
  const dateParts = birthData.date.split('-');
  if (dateParts.length !== 3) {
    throw new Error(`Invalid date format. Expected YYYY-MM-DD, got: ${birthData.date}`);
  }
  
  const [year, month, day] = dateParts.map(Number);
  
  // Validate parsed values
  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    throw new Error(`Invalid date values. Year: ${year}, Month: ${month}, Day: ${day}`);
  }
  
  if (year < 1900 || year > 2100) {
    throw new Error(`Year out of range: ${year}`);
  }
  
  if (month < 1 || month > 12) {
    throw new Error(`Invalid month: ${month}`);
  }
  
  if (day < 1 || day > 31) {
    throw new Error(`Invalid day: ${day}`);
  }
  
  const westernSign = getWesternSign(month, day);
  const chineseSign = getChineseSign(year);
  
  // Determine element based on Western sign
  const elementMap: Record<string, string> = {
    'Aries': 'Fire', 'Leo': 'Fire', 'Sagittarius': 'Fire',
    'Taurus': 'Earth', 'Virgo': 'Earth', 'Capricorn': 'Earth',
    'Gemini': 'Air', 'Libra': 'Air', 'Aquarius': 'Air',
    'Cancer': 'Water', 'Scorpio': 'Water', 'Pisces': 'Water'
  };
  
  return {
    westernSign,
    chineseSign,
    element: elementMap[westernSign] || 'Unknown'
  };
}

