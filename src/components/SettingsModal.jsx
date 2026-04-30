import React, { useState, useEffect } from 'react';
import { X, Key, Bot } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function SettingsModal({ isOpen, onClose }) {
  const { openAiKey, anthropicKey, selectedModel, saveKeys } = useAppContext();
  
  const [localOpenAi, setLocalOpenAi] = useState('');
  const [localAnthropic, setLocalAnthropic] = useState('');
  const [localModel, setLocalModel] = useState('gpt-4o');

  useEffect(() => {
    if (isOpen) {
      setLocalOpenAi(openAiKey || '');
      setLocalAnthropic(anthropicKey || '');
      setLocalModel(selectedModel || 'gpt-4o');
    }
  }, [isOpen, openAiKey, anthropicKey, selectedModel]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveKeys(localOpenAi, localAnthropic, localModel);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="glass-panel" style={{
        width: '100%', maxWidth: '500px',
        padding: '32px',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute', top: '16px', right: '16px',
            background: 'none', border: 'none', color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
        >
          <X size={24} />
        </button>

        <h2 className="heading-md" style={{ marginBottom: '8px' }}>Configurações BYOK</h2>
        <p className="text-body" style={{ marginBottom: '24px' }}>Insira suas chaves de API para habilitar a geração de conteúdo. As chaves ficam salvas apenas no seu navegador.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
              <Key size={16} /> OpenAI API Key
            </label>
            <input 
              type="password" 
              className="input-premium" 
              placeholder="sk-proj-..."
              value={localOpenAi}
              onChange={(e) => setLocalOpenAi(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
              <Key size={16} /> Anthropic API Key
            </label>
            <input 
              type="password" 
              className="input-premium" 
              placeholder="sk-ant-..."
              value={localAnthropic}
              onChange={(e) => setLocalAnthropic(e.target.value)}
            />
          </div>

          <div style={{ height: '1px', background: 'var(--border-glass)', margin: '8px 0' }} />

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
              <Bot size={16} /> Modelo Principal
            </label>
            <select 
              className="input-premium"
              value={localModel}
              onChange={(e) => setLocalModel(e.target.value)}
              style={{ appearance: 'none' }}
            >
              <option value="gpt-4o" disabled={!localOpenAi && localOpenAi !== ''}>GPT-4o (Recomendado)</option>
              <option value="claude-3-5-sonnet-20240620" disabled={!localAnthropic && localAnthropic !== ''}>Claude 3.5 Sonnet</option>
              <option value="gpt-4-turbo" disabled={!localOpenAi && localOpenAi !== ''}>GPT-4 Turbo</option>
            </select>
          </div>

          <button className="btn-primary" onClick={handleSave} style={{ marginTop: '16px' }}>
            Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  );
}
