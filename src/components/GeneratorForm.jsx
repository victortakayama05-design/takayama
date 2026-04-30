import React, { useState } from 'react';
import { ImageUp, Link, Wand2 } from 'lucide-react';

export default function GeneratorForm({ onGenerate, isLoading }) {
  const [topic, setTopic] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic) return;
    onGenerate({ topic, referenceUrl, file });
  };

  return (
    <div className="glass-panel" style={{ padding: '32px', marginBottom: '32px' }}>
      <h2 className="heading-md" style={{ marginBottom: '24px' }}>Crie seu Post Viral</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Tópico / Ideia Principal *</label>
          <input 
            type="text" 
            className="input-premium" 
            placeholder="Ex: Como a IA vai substituir programadores juniores..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
              <Link size={16} /> URL de Referência (Clonagem Ética)
            </label>
            <input 
              type="url" 
              className="input-premium" 
              placeholder="https://instagram.com/p/..."
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
              <ImageUp size={16} /> Imagem de Referência
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                style={{
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer'
                }}
              />
              <div className="input-premium" style={{ display: 'flex', alignItems: 'center', color: file ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                {file ? file.name : "Clique para anexar ou arraste uma imagem"}
              </div>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          disabled={isLoading || !topic}
          style={{ 
            marginTop: '16px', 
            opacity: (isLoading || !topic) ? 0.7 : 1,
            cursor: (isLoading || !topic) ? 'not-allowed' : 'pointer',
            padding: '16px'
          }}
        >
          {isLoading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               Processando Alquimia...
            </span>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Wand2 size={20} /> Gerar Post Viral e Automação
            </span>
          )}
        </button>

      </form>
    </div>
  );
}
