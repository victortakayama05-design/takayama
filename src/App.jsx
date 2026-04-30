import React, { useState } from 'react';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import GeneratorForm from './components/GeneratorForm';
import ResultPanel from './components/ResultPanel';
import { useAppContext } from './context/AppContext';
import n8nWorkflowJson from './assets/n8n-workflow-viralalchemy.json';

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const { isConfigured, selectedModel, openAiKey, anthropicKey } = useAppContext();

  const handleGenerate = async ({ topic, referenceUrl, file }) => {
    if (!isConfigured) {
      setIsSettingsOpen(true);
      return;
    }

    setIsGenerating(true);
    setResult(null);

    // Simulated API Call to the selected model (OpenAI or Anthropic)
    // In a real scenario, we would use fetch() with the provided keys
    console.log(`Generating using ${selectedModel} with BYOK logic...`);
    
    setTimeout(() => {
      // Mock generated response
      const mockResult = {
        carousel: [
          { type: 'Capa', text: topic, visualInfo: 'Imagem de impacto com texto grande no centro, fundo escuro com neon.' },
          { type: 'Problema', text: 'Você percebeu que as ferramentas estão ficando cada vez mais autônomas?', visualInfo: 'Gráfico ou ícone de robô assumindo tarefas.' },
          { type: 'Solução', text: 'A chave não é competir, é orquestrar. Usar o N8N para conectar as pontas.', visualInfo: 'Diagrama de nós estilo n8n.' },
          { type: 'CTA', text: 'Comente "AUTOMATIZAR" que te envio o mapa mental exato.', visualInfo: 'Seta apontando para baixo (comentários) e ícone de presente.' }
        ],
        caption: `A revolução não vai esperar você se adaptar. 🚀\n\nNós estamos vendo uma mudança drástica na forma como o trabalho digital é feito. ${topic} não é apenas uma teoria, é a realidade.\n\nPara não ficar para trás, você precisa começar a orquestrar suas próprias soluções em vez de apenas operar as dos outros.\n\n👇 Quer dar o primeiro passo?\nComente "AUTOMATIZAR" abaixo que eu vou te enviar no DM um mapa mental e os primeiros passos para dominar essa nova era.\n\n#InteligenciaArtificial #Automacao #Tecnologia #N8N #FuturoDoTrabalho`,
        n8nWorkflow: n8nWorkflowJson
      };

      setResult(mockResult);
      setIsGenerating(false);
    }, 3500); // simulate network delay
  };

  return (
    <div>
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />
      
      <main className="container" style={{ padding: '40px 24px', maxWidth: '900px' }}>
        
        {!isConfigured && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '24px', color: '#fca5a5' }}>
            <strong>Atenção:</strong> Configure suas chaves de API clicando em "Configurar" no menu superior para começar a gerar conteúdo.
          </div>
        )}

        <GeneratorForm onGenerate={handleGenerate} isLoading={isGenerating} />
        
        {result && <ResultPanel result={result} />}
        
      </main>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}

export default App;
