import OpenAI from 'openai';
import type { PageContent, Action } from '../types';

export async function generateContent(
  apiKey: string,
  pageContent: PageContent,
  action: Action
): Promise<string> {
  if (!apiKey) {
    throw new Error('OpenAI API key is required');
  }

  const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });

  // Prepare the content for the prompt
  const contentText = `
Title: ${pageContent.title}
URL: ${pageContent.url}
${pageContent.metaDescription ? `Description: ${pageContent.metaDescription}` : ''}

Content:
${pageContent.textContent}

${pageContent.images.length > 0 ? `Images found: ${pageContent.images.length}` : ''}
`;

  // Build the system prompt based on action language
  let systemPrompt = action.prompt;
  if (action.language === 'zh-CN') {
    systemPrompt += '\n\nPlease respond in Simplified Chinese (简体中文).';
  } else if (action.language === 'en') {
    systemPrompt += '\n\nPlease respond in English.';
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-5-mini',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: contentText,
        },
      ]
    });

    return response.choices[0]?.message?.content || 'No content generated';
  } catch (error) {
    console.error('OpenAI API error:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate content: ${error.message}`);
    }
    throw new Error('Failed to generate content');
  }
}
