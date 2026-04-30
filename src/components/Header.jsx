import React from 'react';
import { Settings, Sparkles, KeyRound } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Header({ onOpenSettings }) {
  const { isConfigured, selectedModel } = useAppContext();

  return (
    <header style={{ padding: '24px 0', borderBottom: '1px solid var(--border-glass)' }}>
      <div className="container flex-between">
        <div className="flex-center" style={{ gap: '12px' }}>
          <div style={{ 
            background: 'var(--accent-gradient)', 
            padding: '8px', 
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-neon)'
          }}>
            <Sparkles size={24} color="#fff" />
          </div>
          <div>
            <h1 className="heading-md" style={{ letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Viral<span className="text-gradient">Alchemy</span>
            </h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automated Viral Post Generator</p>
          </div>
        </div>

        <div className="flex-center" style={{ gap: '16px' }}>
          {isConfigured ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(16, 185, 129, 0.1)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: '600' }}>{selectedModel} Ready</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(239, 68, 68, 0.1)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--error)' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--error)', fontWeight: '600' }}>Missing API Key</span>
            </div>
          )}
          
          <button className="btn-secondary" onClick={onOpenSettings} style={{ padding: '8px 16px' }}>
            <Settings size={18} />
            <span style={{ fontSize: '0.9rem' }}>Configurar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
