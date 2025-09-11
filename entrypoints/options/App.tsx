import React, { useState, useEffect } from 'react';
import { getSettings, saveSettings, resetToDefaults } from '../../utils/storage';
import type { Action, Settings } from '../../types';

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

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    wrapper: {
      maxWidth: '1600px',
      margin: '0 auto',
      padding: '40px 32px',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '32px',
    },
    iconBox: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#111827',
      margin: 0,
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      marginTop: '4px',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb',
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '20px',
    },
    sectionIcon: {
      width: '32px',
      height: '32px',
      backgroundColor: '#10b981',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: 0,
    },
    sectionDesc: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '2px',
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
      fontFamily: 'monospace',
      outline: 'none',
      transition: 'border-color 0.2s',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px',
    },
    tip: {
      fontSize: '12px',
      color: '#4b5563',
      backgroundColor: '#eff6ff',
      padding: '12px',
      borderRadius: '8px',
      border: '1px solid #bfdbfe',
      marginTop: '12px',
    },
    button: {
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '500',
      borderRadius: '8px',
      border: '1px solid #d1d5db',
      backgroundColor: '#ffffff',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      border: 'none',
    },
    actionCard: {
      backgroundColor: '#f9fafb',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '16px',
      border: '1px solid #e5e7eb',
    },
    textarea: {
      width: '100%',
      padding: '14px 16px',
      fontSize: '14px',
      fontFamily: 'monospace',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      backgroundColor: '#ffffff',
      resize: 'vertical',
      minHeight: '250px',
      outline: 'none',
      transition: 'border-color 0.2s',
      lineHeight: '1.6',
    },
    deleteButton: {
      padding: '8px',
      borderRadius: '6px',
      border: '1px solid #d1d5db',
      backgroundColor: '#ffffff',
      color: '#ef4444',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    successMessage: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 16px',
      backgroundColor: '#d1fae5',
      color: '#065f46',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconBox}>✨</div>
          <div>
            <h1 style={styles.title}>Sumit Settings</h1>
            <p style={styles.subtitle}>Configure your AI content generation preferences</p>
          </div>
        </div>

        {/* API Key Section */}
        <div style={styles.card}>
          <div style={styles.sectionHeader}>
            <div style={{ ...styles.sectionIcon, backgroundColor: '#10b981' }}>🔑</div>
            <div>
              <h2 style={styles.sectionTitle}>OpenAI API Key</h2>
              <p style={styles.sectionDesc}>Required for AI content generation</p>
            </div>
          </div>
          
          <div>
            <label style={styles.label}>Your API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            />
            <div style={styles.tip}>
              💡 <strong>Tip:</strong> Your API key is encrypted and stored locally. Get your key from the{' '}
              <a 
                href="https://platform.openai.com/api-keys" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#2563eb', textDecoration: 'underline' }}
              >
                OpenAI Dashboard
              </a>
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div style={styles.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={styles.sectionHeader}>
              <div style={{ ...styles.sectionIcon, backgroundColor: '#8b5cf6' }}>🎯</div>
              <div>
                <h2 style={styles.sectionTitle}>Custom Actions</h2>
                <p style={styles.sectionDesc}>Configure AI prompts for content generation</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleReset}
                style={styles.button}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
              >
                ↻ Reset
              </button>
              <button
                onClick={addAction}
                style={{ ...styles.button, ...styles.primaryButton }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                + Add Action
              </button>
            </div>
          </div>

          <div>
            {actions.map((action, index) => (
              <div key={action.id} style={styles.actionCard}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={styles.label}>Action Name</label>
                    <input
                      value={action.name}
                      onChange={(e) => updateAction(index, 'name', e.target.value)}
                      placeholder="Enter action name..."
                      style={styles.input}
                      onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    />
                  </div>
                  <div>
                    <label style={styles.label}>Language</label>
                    <button
                      onClick={() => toggleLanguage(index)}
                      style={{ ...styles.button, minWidth: '80px' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                    >
                      🌐 {action.language === 'zh-CN' ? '中文' : action.language === 'en' ? 'EN' : 'Auto'}
                    </button>
                  </div>
                  <div>
                    <label style={{ ...styles.label, opacity: 0 }}>Delete</label>
                    <button
                      onClick={() => deleteAction(index)}
                      style={styles.deleteButton}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                
                <div>
                  <label style={styles.label}>📝 AI Prompt Template</label>
                  <textarea
                    value={action.prompt}
                    onChange={(e) => updateAction(index, 'prompt', e.target.value)}
                    placeholder="Enter the AI prompt for this action..."
                    style={styles.textarea}
                    onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', alignItems: 'center' }}>
          {saved && (
            <div style={styles.successMessage}>
              ✓ Settings saved successfully!
            </div>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              ...styles.button,
              ...styles.primaryButton,
              minWidth: '140px',
              padding: '10px 20px',
              fontSize: '15px',
              opacity: saving ? 0.6 : 1,
              cursor: saving ? 'not-allowed' : 'pointer',
            }}
          >
            {saving ? '⏳ Saving...' : '💾 Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Options;