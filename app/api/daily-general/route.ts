import { NextRequest, NextResponse } from 'next/server';
import googleAI from '@/lib/google-ai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sign, language = 'en' } = body;

    if (!sign) {
      return NextResponse.json(
        { error: 'Missing sign parameter' },
        { status: 400 }
      );
    }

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
    
    const prompt = `You are a Cosmic Weather Forecaster. Date: ${today}. User Sign: ${sign}. Task: Provide a 2-sentence energy summary and 1 non-magical action item. ${languageInstruction} Output JSON.

${isChinese ? '请提供：\n1. 今日的两句话能量总结（宇宙天气预报）\n2. 一个实用的、非魔法的行动建议' : 'Provide:\n1. A 2-sentence energy summary for today (cosmic weather forecast)\n2. One practical, non-magical action item they can do today'}

Output ONLY a valid JSON object:
{
  "energySummary": "${isChinese ? '关于今日宇宙能量的两句话...' : "Two sentences about today's cosmic energy..."}",
  "actionItem": "${isChinese ? '一个实用的行动建议...' : 'One practical action item...'}"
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
    
    let reading;
    try {
      reading = JSON.parse(text || '{}');
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw text:', text);
      throw new Error(`Failed to parse AI response as JSON: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
    }

    return NextResponse.json({
      date: new Date().toISOString().split('T')[0],
      energySummary: reading.energySummary || '',
      actionItem: reading.actionItem || '',
    });
  } catch (error) {
    console.error('Error generating daily reading:', error);
    return NextResponse.json(
      { error: 'Failed to generate daily reading' },
      { status: 500 }
    );
  }
}

