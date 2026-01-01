import { NextRequest, NextResponse } from 'next/server';
import googleAI from '@/lib/google-ai';
import { calculateSigns, type BirthData } from '@/lib/astrology';

export async function POST(request: NextRequest) {
  try {
    const body: BirthData & { language?: string } = await request.json();
    const { date, time, location, gender, language = 'en' } = body;

    // Validate input
    if (!date || !time || !location || !gender) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Calculate astrology signs
    const signs = calculateSigns(body);

    // Generate personality analysis using Google AI
    const isChinese = language === 'zh';
    const languageInstruction = isChinese 
      ? '请用中文回答。所有内容必须使用简体中文。'
      : 'Please respond in English.';
    
    const prompt = `You are an expert Astrologer and BaZi master. Based on birth data, calculate Western/Chinese signs. Provide a warm personality analysis (Traits, Strengths, Soft Weaknesses) using the 'Barnum Effect'. ${languageInstruction} Output JSON.

User Birth Data:
- Date: ${date}
- Time: ${time}
- Location: ${location}
- Gender: ${gender}
- Western Sign: ${signs.westernSign}
- Chinese Sign: ${signs.chineseSign}
- Element: ${signs.element}

${isChinese ? '请提供温暖、个性化的性格分析。使用巴纳姆效应创建感觉个人化但普遍适用的陈述。' : 'Provide a warm, personalized personality analysis. Use the Barnum Effect to create statements that feel personal but are universally relatable.'} Output ONLY a valid JSON object with:
{
  "traits": [${isChinese ? '"特质1", "特质2", "特质3"' : '"trait1", "trait2", "trait3"'}],
  "strengths": [${isChinese ? '"优势1", "优势2", "优势3"' : '"strength1", "strength2", "strength3"'}],
  "softWeaknesses": [${isChinese ? '"成长点1", "成长点2"' : '"weakness1", "weakness2"'}]
}`;

    const model = googleAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.8,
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
    
    let analysis;
    try {
      analysis = JSON.parse(text || '{}');
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw text:', text);
      throw new Error(`Failed to parse AI response as JSON: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
    }

    return NextResponse.json({
      ...signs,
      personalityAnalysis: analysis,
    });
  } catch (error) {
    console.error('Error analyzing profile:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to analyze profile';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

