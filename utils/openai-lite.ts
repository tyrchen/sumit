import type { PageContent, Action } from '../types';

export async function generateContentLite(
  apiKey: string,
  pageContent: PageContent,
  action: Action
): Promise<string> {
  if (!apiKey) {
    throw new Error('OpenAI API key is required');
  }

  // Prepare the content for the prompt
  const contentText = `
Title: ${pageContent.title}
URL: ${pageContent.url}
${pageContent.metaDescription ? `Description: ${pageContent.metaDescription}` : ''}

Content:
${pageContent.textContent}

${pageContent.images.length > 0 ? `Images found: ${pageContent.images.length}` : ''}
`;

  // Build the developer prompt with language instructions
  let developerPrompt = 'You are a helpful assistant that reads web page content and generates various types of content based on user-defined prompts. Always respond in a clear, structured format suitable for the requested content type.';

  if (action.language === 'zh-CN') {
    developerPrompt += ' Please respond in Simplified Chinese (简体中文).';
  } else if (action.language === 'en') {
    developerPrompt += ' Please respond in English.';
  }

  // Combine the user's action prompt with the page content
  const userMessage = `${action.prompt}\n\nPage Content:\n${contentText}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-5-mini',
        reasoning_effort: 'low',
        messages: [
          {
            role: 'developer',
            content: developerPrompt,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
      throw new Error(error.error?.message || `API request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No content generated';
  } catch (error) {
    console.error('OpenAI API error:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate content: ${error.message}`);
    }
    throw new Error('Failed to generate content');
  }
}
