import { useState, useEffect } from 'react';
import { Settings, Loader2 } from 'lucide-react';
import { getApiKey, getActions } from '@/utils/storage';
import type { Action } from '@/types';

function App() {
  const [actions, setActions] = useState<Action[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [processingAction, setProcessingAction] = useState<string | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const storedActions = await getActions();
    setActions(storedActions);
    const key = await getApiKey();
    setApiKey(key || '');
  };

  const extractContent = async () => {
    try {
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
      if (!tab.id) {
        throw new Error('No active tab found');
      }

      // Try to inject content script first if not already injected
      try {
        await browser.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content-scripts/content.js']
        });
      } catch (injectionError) {
        // Content script might already be injected, continue
        console.log('Content script may already be injected:', injectionError);
      }

      // Small delay to ensure content script is ready
      await new Promise(resolve => setTimeout(resolve, 100));

      const response = await browser.tabs.sendMessage(tab.id, { action: 'extractContent' });
      if (response?.content) {
        return response.content;
      }
      throw new Error('Failed to extract content');
    } catch (error) {
      console.error('Error extracting content:', error);
      throw new Error('Failed to extract page content. Please refresh the page and try again.');
    }
  };

  const handleActionClick = async (actionId: string) => {
    if (!apiKey) {
      alert('Please set your OpenAI API key in the settings');
      return;
    }
    
    setProcessingAction(actionId);
    setIsLoading(true);

    try {
      // Extract content
      const content = await extractContent();
      
      // Find the selected action
      const action = actions.find(a => a.id === actionId);
      if (!action) {
        throw new Error('Action not found');
      }

      // Send to background script for OpenAI generation
      const response = await browser.runtime.sendMessage({
        action: 'generateContent',
        pageContent: content,
        actionData: action
      });

      if (!response || !response.success) {
        throw new Error(response?.error || 'Failed to generate content - no response from background script');
      }

      // Send to content script to show in side panel
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
      if (tab.id) {
        try {
          await browser.tabs.sendMessage(tab.id, {
            action: 'showResult',
            result: response.result,
            actionName: action.name
          });
        } catch (err) {
          console.error('Error showing result:', err);
          // Still close popup even if side panel fails
        }
      }
      
      // Close popup after successful generation
      window.close();
    } catch (error) {
      console.error('Error:', error);
      alert(error instanceof Error ? error.message : 'An error occurred. Please try again.');
      setProcessingAction(null);
      setIsLoading(false);
    }
  };

  const openSettings = () => {
    browser.runtime.openOptionsPage();
  };

  return (
    <div style={{
      width: '280px',
      padding: '12px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#ffffff'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '12px',
        paddingBottom: '12px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <h1 style={{
          fontSize: '16px',
          fontWeight: '600',
          margin: 0,
          color: '#1f2937'
        }}>
          Sumit
        </h1>
        <button
          onClick={openSettings}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Settings style={{ width: '16px', height: '16px', color: '#6b7280' }} />
        </button>
      </div>

      {/* Main Content */}
      {!apiKey ? (
        <div style={{
          padding: '12px',
          backgroundColor: '#fef3c7',
          border: '1px solid #fde68a',
          borderRadius: '6px',
          fontSize: '12px',
          color: '#92400e',
          textAlign: 'center'
        }}>
          Please set your OpenAI API key in settings
        </div>
      ) : (
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px'
        }}>
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleActionClick(action.id)}
              disabled={isLoading}
              style={{
                position: 'relative',
                padding: '10px 8px',
                backgroundColor: processingAction === action.id ? '#ede9fe' : '#ffffff',
                border: processingAction === action.id ? '1px solid #8b5cf6' : '1px solid #e5e7eb',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '500',
                color: processingAction === action.id ? '#6d28d9' : '#374151',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s',
                opacity: isLoading && processingAction !== action.id ? 0.5 : 1,
                transform: processingAction === action.id ? 'scale(0.98)' : 'scale(1)'
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                  e.currentTarget.style.borderColor = '#9ca3af';
                  e.currentTarget.style.transform = 'scale(1.02)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading || processingAction !== action.id) {
                  e.currentTarget.style.backgroundColor = processingAction === action.id ? '#ede9fe' : '#ffffff';
                  e.currentTarget.style.borderColor = processingAction === action.id ? '#8b5cf6' : '#e5e7eb';
                  e.currentTarget.style.transform = processingAction === action.id ? 'scale(0.98)' : 'scale(1)';
                }
              }}
            >
              {/* Icon */}
              <div style={{
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {processingAction === action.id && isLoading ? (
                  <Loader2 style={{ 
                    width: '16px', 
                    height: '16px', 
                    color: '#8b5cf6',
                    animation: 'spin 1s linear infinite' 
                  }} />
                ) : (
                  <span style={{ fontSize: '18px' }}>
                    {action.id === 'summary' && '📝'}
                    {action.id === 'ideas' && '💡'}
                    {action.id === 'blog' && '✍️'}
                    {!['summary', 'ideas', 'blog'].includes(action.id) && '✨'}
                  </span>
                )}
              </div>
              
              {/* Text */}
              <span style={{ 
                display: 'block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                width: '100%'
              }}>
                {action.name}
              </span>
              
              {/* Language Badge */}
              {action.language && (
                <span style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  fontSize: '9px',
                  padding: '1px 4px',
                  backgroundColor: processingAction === action.id ? '#8b5cf6' : '#e5e7eb',
                  color: processingAction === action.id ? '#ffffff' : '#6b7280',
                  borderRadius: '3px',
                  fontWeight: '600'
                }}>
                  {action.language === 'zh-CN' ? 'ZH' : action.language.toUpperCase()}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;