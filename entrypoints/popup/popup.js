// Lightweight popup without React for faster loading

// Cache storage data for faster access
let apiKey = '';
let actions = [];
let isLoading = false;
let processingAction = null;

// Default actions
const DEFAULT_ACTIONS = [
  {
    id: 'summary',
    name: 'Summary',
    prompt: 'Please provide a concise summary of the following content. Focus on the key points and main ideas.',
    language: 'en',
  },
  {
    id: 'ideas',
    name: 'Ideas',
    prompt: 'Based on the following content, generate creative ideas and insights. Think about potential applications, improvements, or related concepts.',
  },
  {
    id: 'blog',
    name: 'Blog',
    prompt: 'Write an engaging blog post based on the following content. Make it informative, well-structured, and interesting to read.',
    language: 'en',
  },
];

// Initialize popup immediately
document.addEventListener('DOMContentLoaded', async () => {
  // Start loading settings in parallel
  const settingsPromise = loadSettings();
  
  // Set up event listeners
  document.getElementById('settingsBtn').addEventListener('click', () => {
    browser.runtime.openOptionsPage();
  });
  
  // Wait for settings to load
  await settingsPromise;
  
  // Render UI
  renderActions();
});

async function loadSettings() {
  try {
    // Get cached data from background script for faster loading
    const response = await browser.runtime.sendMessage({ action: 'getSettings' });
    
    if (response && response.success) {
      apiKey = response.apiKey || '';
      actions = response.actions || DEFAULT_ACTIONS;
    } else {
      // Fallback to direct storage access
      const result = await browser.storage.sync.get(['apiKey', 'actions']);
      apiKey = result.apiKey || '';
      actions = result.actions || DEFAULT_ACTIONS;
    }
  } catch (error) {
    console.error('Error loading settings:', error);
    actions = DEFAULT_ACTIONS;
  }
}

function renderActions() {
  const container = document.getElementById('actions');
  const noApiKeyWarning = document.getElementById('noApiKey');
  
  if (!apiKey) {
    noApiKeyWarning.style.display = 'block';
    container.style.display = 'none';
    return;
  }
  
  noApiKeyWarning.style.display = 'none';
  container.style.display = 'grid';
  container.innerHTML = '';
  
  actions.forEach(action => {
    const button = document.createElement('button');
    button.className = 'action-btn';
    button.disabled = isLoading;
    
    // Icon
    const iconDiv = document.createElement('div');
    iconDiv.className = 'action-icon';
    iconDiv.innerHTML = getActionIcon(action.id);
    
    // Name
    const nameSpan = document.createElement('span');
    nameSpan.className = 'action-name';
    nameSpan.textContent = action.name;
    
    // Language badge
    if (action.language) {
      const badge = document.createElement('span');
      badge.className = 'lang-badge';
      badge.textContent = action.language === 'zh-CN' ? 'ZH' : action.language.toUpperCase();
      button.appendChild(badge);
    }
    
    button.appendChild(iconDiv);
    button.appendChild(nameSpan);
    
    button.addEventListener('click', () => handleActionClick(action));
    container.appendChild(button);
  });
}

function getActionIcon(actionId) {
  switch (actionId) {
    case 'summary': return '📝';
    case 'ideas': return '💡';
    case 'blog': return '✍️';
    default: return '✨';
  }
}

async function handleActionClick(action) {
  if (!apiKey || isLoading) return;
  
  isLoading = true;
  processingAction = action.id;
  
  // Update UI to show processing
  updateActionButtons();
  
  try {
    // Extract content from current page
    const content = await extractContent();
    
    // Generate content using background script
    const response = await browser.runtime.sendMessage({
      action: 'generateContent',
      pageContent: content,
      actionData: action
    });
    
    if (!response || !response.success) {
      throw new Error(response?.error || 'Failed to generate content');
    }
    
    // Show result in side panel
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
      }
    }
    
    // Close popup
    window.close();
  } catch (error) {
    console.error('Error:', error);
    alert(error.message || 'An error occurred. Please try again.');
    isLoading = false;
    processingAction = null;
    updateActionButtons();
  }
}

async function extractContent() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab.id) {
    throw new Error('No active tab found');
  }
  
  // Try to inject content script if needed
  try {
    await browser.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content-scripts/content.js']
    });
    // Small delay to ensure script is ready
    await new Promise(resolve => setTimeout(resolve, 50));
  } catch (err) {
    // Content script might already be injected
    console.log('Content script may already be injected:', err);
  }
  
  const response = await browser.tabs.sendMessage(tab.id, { action: 'extractContent' });
  if (response?.content) {
    return response.content;
  }
  throw new Error('Failed to extract page content. Please refresh the page and try again.');
}

function updateActionButtons() {
  const buttons = document.querySelectorAll('.action-btn');
  buttons.forEach(button => {
    const nameSpan = button.querySelector('.action-name');
    const actionName = nameSpan.textContent;
    const action = actions.find(a => a.name === actionName);
    
    if (action && processingAction === action.id) {
      button.classList.add('processing');
      const iconDiv = button.querySelector('.action-icon');
      iconDiv.innerHTML = '<div class="spinner"></div>';
    } else {
      button.classList.remove('processing');
      button.disabled = isLoading;
      if (action) {
        const iconDiv = button.querySelector('.action-icon');
        iconDiv.innerHTML = getActionIcon(action.id);
      }
    }
  });
}