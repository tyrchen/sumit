export interface PageContent {
  title: string;
  url: string;
  metaDescription: string;
  textContent: string;
  images: string[];
  timestamp: string;
}

export interface Action {
  id: string;
  name: string;
  prompt: string;
  language?: 'en' | 'zh-CN';
}

export interface GeneratedContent {
  action: string;
  content: string;
  timestamp: string;
}

export interface Settings {
  apiKey: string;
  actions: Action[];
}