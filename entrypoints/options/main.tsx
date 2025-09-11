import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Trash2, Plus, Save, RotateCcw, Key, Sparkles, Globe, Code2, Wand2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { getSettings, saveSettings, resetToDefaults } from '../../utils/storage';
import type { Action, Settings } from '../../types';
import '../../assets/globals.css';
import './style.css';

function Options() {
  const [apiKey, setApiKey] = useState<string>('');
  const [actions, setActions] = useState<Action[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await getSettings();
    setApiKey(settings.apiKey);
    setActions(settings.actions);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSettings({ apiKey, actions });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Failed to save settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to reset to default actions?')) {
      await resetToDefaults();
      await loadSettings();
    }
  };

  const addAction = () => {
    const newAction: Action = {
      id: `action_${Date.now()}`,
      name: 'New Action',
      prompt: 'Enter your prompt here...',
      language: 'en',
    };
    setActions([...actions, newAction]);
  };

  const updateAction = (index: number, field: keyof Action, value: string) => {
    const updatedActions = [...actions];
    updatedActions[index] = {
      ...updatedActions[index],
      [field]: value,
    };
    setActions(updatedActions);
  };

  const deleteAction = (index: number) => {
    const updatedActions = actions.filter((_, i) => i !== index);
    setActions(updatedActions);
  };

  const toggleLanguage = (index: number) => {
    const updatedActions = [...actions];
    const currentLang = updatedActions[index].language;
    updatedActions[index].language = 
      currentLang === 'en' ? 'zh-CN' : 
      currentLang === 'zh-CN' ? undefined : 
      'en';
    setActions(updatedActions);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sumit Settings</h1>
            <p className="text-sm text-gray-600 mt-1">Configure your AI content generation preferences</p>
          </div>
        </div>

        {/* API Key Section */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-md border border-gray-200">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Key className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">OpenAI API Key</h2>
              <p className="text-xs text-gray-500">Required for AI content generation</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <Label htmlFor="apiKey" className="text-sm font-medium text-gray-700 mb-2 block">Your API Key</Label>
              <Input
                id="apiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="font-mono bg-gray-50 border-gray-300 focus:border-violet-500 rounded-lg"
              />
            </div>
            <div className="text-xs text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
              <span className="font-medium">💡 Tip:</span> Your API key is encrypted and stored locally. Get your key from the{' '}
              <a 
                href="https://platform.openai.com/api-keys" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline font-medium"
              >
                OpenAI Dashboard
              </a>
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-md border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                <Wand2 className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Custom Actions</h2>
                <p className="text-xs text-gray-500">Configure AI prompts for content generation</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="border-gray-300 hover:bg-gray-50"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button
                size="sm"
                onClick={addAction}
                className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Action
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {actions.map((action, index) => (
              <div key={action.id} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-1">
                    <Label htmlFor={`name_${action.id}`} className="text-xs font-medium text-gray-600 mb-1.5 block">Action Name</Label>
                    <Input
                      id={`name_${action.id}`}
                      value={action.name}
                      onChange={(e) => updateAction(index, 'name', e.target.value)}
                      className="font-medium bg-white border-gray-300 focus:border-violet-500 rounded-lg"
                      placeholder="Enter action name..."
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <div>
                      <Label className="text-xs font-medium text-gray-600 mb-1.5 block">Language</Label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleLanguage(index)}
                        className="min-w-[70px] border-gray-300 hover:bg-gray-100 flex items-center gap-1"
                      >
                        <Globe className="w-3 h-3" />
                        {action.language === 'zh-CN' ? '中文' : 
                         action.language === 'en' ? 'EN' : 
                         'Auto'}
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteAction(index)}
                      className="h-9 w-9 hover:bg-red-100 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-gray-500" />
                    <Label htmlFor={`prompt_${action.id}`} className="text-xs font-medium text-gray-600">AI Prompt Template</Label>
                  </div>
                  <Textarea
                    id={`prompt_${action.id}`}
                    value={action.prompt}
                    onChange={(e) => updateAction(index, 'prompt', e.target.value)}
                    rows={4}
                    placeholder="Enter the AI prompt for this action. Use {content} to reference the page content..."
                    className="font-mono text-sm bg-white border-gray-300 focus:border-violet-500 rounded-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          {saved && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-medium">Settings saved successfully!</span>
            </div>
          )}
          <Button
            onClick={handleSave}
            disabled={saving}
            className="min-w-[140px] bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-medium py-2.5 px-5 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            {saving ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </div>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// Render the Options component
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Options />
  </React.StrictMode>,
);