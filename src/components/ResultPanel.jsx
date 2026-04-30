import React, { useState } from 'react';
import { Copy, Download, CheckCircle2, ChevronRight, Share2, Workflow } from 'lucide-react';

export default function ResultPanel({ result }) {
  const [activeTab, setActiveTab] = useState('carousel');
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(result.caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadN8n = () => {
    // Basic download of the json asset
    const element = document.createElement("a");
    const file = new Blob([JSON.stringify(result.n8nWorkflow, null, 2)], {type: 'application/json'});
    element.href = URL.createObjectURL(file);
    element.download = "viralalchemy_post_automation.json";
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-glass)', marginBottom: '24px' }}>
        <button 
          onClick={() => setActiveTab('carousel')}
          style={{ 
            background: 'none', border: 'none', padding: '12px 24px', cursor: 'pointer',
            color: activeTab === 'carousel' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'carousel' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            fontWeight: activeTab === 'carousel' ? '600' : '400',
            transition: 'all 0.2s'
          }}
        >
          Carrossel
        </button>
        <button 
          onClick={() => setActiveTab('caption')}
          style={{ 
            background: 'none', border: 'none', padding: '12px 24px', cursor: 'pointer',
            color: activeTab === 'caption' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'caption' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            fontWeight: activeTab === 'caption' ? '600' : '400',
            transition: 'all 0.2s'
          }}
        >
          Legenda
        </button>
        <button 
          onClick={() => setActiveTab('automation')}
          style={{ 
            background: 'none', border: 'none', padding: '12px 24px', cursor: 'pointer',
            color: activeTab === 'automation' ? 'var(--success)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'automation' ? '2px solid var(--success)' : '2px solid transparent',
            fontWeight: activeTab === 'automation' ? '600' : '400',
            transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <Workflow size={16} /> Automação (N8N)
        </button>
      </div>

      {activeTab === 'carousel' && (
        <div>
          <h3 className="heading-md" style={{ marginBottom: '16px' }}>Roteiro do Carrossel</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {result.carousel.map((slide, index) => (
              <div key={index} style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-glass)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '600', color: 'var(--accent-primary)' }}>Slide {index + 1}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{slide.type}</span>
                </div>
                <p style={{ fontSize: '1.1rem', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)' }}>"{slide.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <ChevronRight size={16} color="var(--accent-secondary)" />
                  Sugestão Visual: {slide.visualInfo}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'caption' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 className="heading-md">Legenda Viral</h3>
            <button className="btn-secondary" onClick={handleCopyCaption} style={{ padding: '8px 16px' }}>
              {copied ? <CheckCircle2 size={16} color="var(--success)" /> : <Copy size={16} />}
              {copied ? 'Copiado!' : 'Copiar'}
            </button>
          </div>
          <div style={{ 
            background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: 'var(--radius-sm)', 
            border: '1px solid var(--border-glass)', whiteSpace: 'pre-wrap', lineHeight: '1.6' 
          }}>
            {result.caption}
          </div>
        </div>
      )}

      {activeTab === 'automation' && (
        <div>
          <h3 className="heading-md" style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Workflow size={24} color="var(--success)" /> Workflow N8N Exclusivo
          </h3>
          <p className="text-body" style={{ marginBottom: '24px' }}>
            Gere interações automáticas para este post. Quando um usuário comentar, ele receberá um DM com o material.
          </p>
          
          <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '24px', borderRadius: 'var(--radius-sm)', marginBottom: '24px' }}>
            <h4 style={{ marginBottom: '16px', color: 'var(--success)' }}>Passo a Passo:</h4>
            <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)' }}>
              <li><strong style={{color: 'var(--text-primary)'}}>Baixe o arquivo JSON</strong> clicando no botão abaixo.</li>
              <li><strong style={{color: 'var(--text-primary)'}}>No seu n8n</strong>, clique em "Add Workflow" e depois na engrenagem no topo direito para selecionar "Import from File".</li>
              <li><strong style={{color: 'var(--text-primary)'}}>Configuração do Gatilho:</strong> No nó "Instagram Trigger", selecione sua credencial conectada e configure para monitorar o novo post (você deve ter publicado o post primeiro).</li>
              <li><strong style={{color: 'var(--text-primary)'}}>Configuração do Arquivo/Link:</strong> No nó de "Send Direct Message", cole o link do material bônus que você prometeu na legenda no lugar de <code>[LINK_AQUI]</code>.</li>
              <li><strong style={{color: 'var(--text-primary)'}}>Ative o workflow</strong> mudando a chave no canto superior direito do n8n para "Active".</li>
            </ol>
          </div>

          <button className="btn-primary" onClick={handleDownloadN8n} style={{ background: 'var(--success)' }}>
            <Download size={20} />
            Baixar n8n-workflow-viralalchemy.json
          </button>
        </div>
      )}

    </div>
  );
}
