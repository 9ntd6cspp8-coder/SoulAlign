import { NextRequest, NextResponse } from 'next/server';
import googleAI from '@/lib/google-ai';

// Tarot card names (Major Arcana)
const TAROT_CARDS = [
  'The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor',
  'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit',
  'Wheel of Fortune', 'Justice', 'The Hanged Man', 'Death', 'Temperance',
  'The Devil', 'The Tower', 'The Star', 'The Moon', 'The Sun',
  'Judgement', 'The World'
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cardId, sign, language = 'en' } = body;

    if (cardId === undefined || !sign) {
      return NextResponse.json(
        { error: 'Missing cardId or sign parameter' },
        { status: 400 }
      );
    }

    const cardName = TAROT_CARDS[cardId] || `Card ${cardId}`;
    const today = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const isChinese = language === 'zh';
    const languageInstruction = isChinese 
      ? '请用中文回答。所有内容必须使用简体中文。'
      : 'Please respond in English.';
    
    const prompt = `You are a Tarot Master. Context: Card ${cardId}, User Sign ${sign}. Task: Interpret this card for today. ${languageInstruction} Output JSON: { fortune, advice, lucky_color, surprise }.

Today's Date: ${today}
Drawn Card: ${cardName} (Card ID: ${cardId})
User's Zodiac Sign: ${sign}

${isChinese ? '请提供有意义的塔罗牌解读。包括：\n1. 运势：这张牌揭示的今日运势\n2. 建议：基于这张牌的实用指引\n3. 幸运颜色：与今日能量相符的颜色\n4. 惊喜：意外的洞察或消息' : 'Provide a meaningful tarot interpretation for today. Include:\n1. Fortune: What this card reveals about their day\n2. Advice: Practical guidance based on this card\n3. Lucky Color: A color that aligns with today\'s energy\n4. Surprise: An unexpected insight or message'}

Output ONLY a valid JSON object:
{
  "fortune": "${isChinese ? '这张牌揭示的内容...' : 'What this card reveals...'}",
  "advice": "${isChinese ? '实用指引...' : 'Practical guidance...'}",
  "luckyColor": "${isChinese ? '颜色名称' : 'Color name'}",
  "surprise": "${isChinese ? '意外的洞察...' : 'Unexpected insight...'}"
}`;

    const model = googleAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.9,
        responseMimeType: 'application/json',
      },
    });
    
    const result = await model.generateContent(prompt);

    const response = result.response;
    let text = response.text();
    
    // Clean up markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Try to extract JSON if it's wrapped in other text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      text = jsonMatch[0];
    }
    
    let reading;
    try {
      reading = JSON.parse(text || '{}');
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw text:', text);
      throw new Error(`Failed to parse AI response as JSON: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
    }

    return NextResponse.json({
      cardId,
      cardName,
      fortune: reading.fortune || '',
      advice: reading.advice || '',
      luckyColor: reading.luckyColor || '',
      surprise: reading.surprise || '',
    });
  } catch (error) {
    console.error('Error generating card reading:', error);
    return NextResponse.json(
      { error: 'Failed to generate card reading' },
      { status: 500 }
    );
  }
}

