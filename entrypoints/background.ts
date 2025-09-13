import { generateContentLite } from '@/utils/openai-lite';
import { getApiKey, getActions } from '@/utils/storage';
import type { PageContent, Action } from '@/types';

export default defineBackground(() => {
  console.log('Sumit background service started', { id: browser.runtime.id });

  // Cache for settings to speed up popup loading
  let cachedApiKey: string | null = null;
  let cachedActions: Action[] | null = null;

  // Load settings on startup
  (async () => {
    cachedApiKey = await getApiKey();
    cachedActions = await getActions();
  })();

  // Listen for storage changes to update cache
  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'sync') {
      if (changes.apiKey) {
        cachedApiKey = changes.apiKey.newValue || null;
      }
      if (changes.actions) {
        cachedActions = changes.actions.newValue || null;
      }
    }
  });

  // Handle messages from popup
  browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSettings') {
      // Return cached settings immediately for fast popup loading
      sendResponse({ 
        success: true, 
        apiKey: cachedApiKey,
        actions: cachedActions
      });
      return false; // Synchronous response
    }

    if (request.action === 'generateContent') {
      (async () => {
        try {
          const apiKey = cachedApiKey || await getApiKey();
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
