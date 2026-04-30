import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // BYOK State
  const [openAiKey, setOpenAiKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4o'); // Default model

  // Load from localStorage on mount
  useEffect(() => {
    const storedOpenAi = localStorage.getItem('viralalchemy_openai_key');
    const storedAnthropic = localStorage.getItem('viralalchemy_anthropic_key');
    const storedModel = localStorage.getItem('viralalchemy_selected_model');

    if (storedOpenAi) setOpenAiKey(storedOpenAi);
    if (storedAnthropic) setAnthropicKey(storedAnthropic);
    if (storedModel) setSelectedModel(storedModel);
  }, []);

  // Save changes to localStorage
  const saveKeys = (openai, anthropic, model) => {
    setOpenAiKey(openai);
    setAnthropicKey(anthropic);
    setSelectedModel(model);
    
    if (openai) localStorage.setItem('viralalchemy_openai_key', openai);
    else localStorage.removeItem('viralalchemy_openai_key');
    
    if (anthropic) localStorage.setItem('viralalchemy_anthropic_key', anthropic);
    else localStorage.removeItem('viralalchemy_anthropic_key');

    if (model) localStorage.setItem('viralalchemy_selected_model', model);
  };

  const isConfigured = !!(openAiKey || anthropicKey);

  return (
    <AppContext.Provider value={{
      openAiKey,
      anthropicKey,
      selectedModel,
      isConfigured,
      saveKeys
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
