import { generateContentLite } from '@/utils/openai-lite';
import { getApiKey } from '@/utils/storage';
import type { PageContent, Action } from '@/types';

export default defineBackground(() => {
  console.log('Sumit background service started', { id: browser.runtime.id });

  // Handle messages from popup
  browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'generateContent') {
      (async () => {
        try {
          const apiKey = await getApiKey();
          if (!apiKey) {
            sendResponse({ success: false, error: 'API key not found. Please set it in the extension settings.' });
            return;
          }

          const { pageContent, actionData } = request;
          const result = await generateContentLite(apiKey, pageContent, actionData);
          
          sendResponse({ success: true, result });
        } catch (error) {
          console.error('Background script error:', error);
          sendResponse({ 
            success: false, 
            error: error instanceof Error ? error.message : 'Failed to generate content' 
          });
        }
      })();
      
      // Return true to indicate we'll send a response asynchronously
      return true;
    }
  });
});
