import type { Action, Settings } from '../types';

const DEFAULT_ACTIONS: Action[] = [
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

export async function getSettings(): Promise<Settings> {
  const result = await browser.storage.sync.get(['apiKey', 'actions']);
  
  return {
    apiKey: result.apiKey || '',
    actions: result.actions || DEFAULT_ACTIONS,
  };
}

export async function saveSettings(settings: Partial<Settings>) {
  const toSave: any = {};
  
  if (settings.apiKey !== undefined) {
    toSave.apiKey = settings.apiKey;
  }
  if (settings.actions !== undefined) {
    toSave.actions = settings.actions;
  }
  
  await browser.storage.sync.set(toSave);
}

export async function getApiKey(): Promise<string | null> {
  const result = await browser.storage.sync.get('apiKey');
  return result.apiKey || null;
}

export async function setApiKey(apiKey: string) {
  await browser.storage.sync.set({ apiKey });
}

export async function getActions(): Promise<Action[]> {
  const result = await browser.storage.sync.get('actions');
  return result.actions || DEFAULT_ACTIONS;
}

export async function setActions(actions: Action[]) {
  await browser.storage.sync.set({ actions });
}

export async function resetToDefaults() {
  await browser.storage.sync.set({ actions: DEFAULT_ACTIONS });
}