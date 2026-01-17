// app/api/generate-hooks/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { openai, hookStyles, HookStyle } from '@/lib/openai';

export async function POST(req: NextRequest) {
  try {
    const { topic, style } = await req.json();

    if (!topic || !style) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const styleConfig = hookStyles[style as HookStyle];
    if (!styleConfig) {
      return NextResponse.json(
        { error: 'Invalid style' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are a LinkedIn ghostwriter. Generate hooks that match the EXACT style requested.

CRITICAL: You must follow the style instructions precisely. Every single hook must match the style format.

Rules:
- Each hook under 150 characters
- Sound human, not like a marketing bot
- Be specific, not generic
- Return ONLY numbered hooks 1-10, no commentary`;

    const examplesText = styleConfig.examples.map((ex, i) => `${i + 1}. ${ex}`).join('\n');

    const userPrompt = `STYLE: ${styleConfig.name}
REQUIREMENT: ${styleConfig.prompt.replace('{topic}', topic)}

EXAMPLES of this style (for reference):
${examplesText}

TOPIC: ${topic}

Generate 10 hooks in this EXACT style. Each hook must clearly follow the ${styleConfig.name} format shown in the examples.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.9,
      max_tokens: 1000,
    });

    const hooksText = completion.choices[0].message.content;

    // Parse the hooks (they should be numbered 1-10)
    const hooks = hooksText
      ?.split('\n')
      .filter(line => line.trim())
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(hook => hook.length > 0)
      .slice(0, 10) || [];

    return NextResponse.json({ hooks });

  } catch (error) {
    console.error('Error generating hooks:', error);
    return NextResponse.json(
      { error: 'Failed to generate hooks' },
      { status: 500 }
    );
  }
}
