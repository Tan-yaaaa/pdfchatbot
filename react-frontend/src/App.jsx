import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { SettingsProvider } from './contexts/SettingsContext';
import IntroPage from './components/IntroPage';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import './styles/App.css';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [documents, setDocuments] = useState([]);
  const [activeMode, setActiveMode] = useState('single');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [messages, setMessages] = useState([]);

  const handleStartConversation = () => {
    setShowIntro(false);
  };

  const handleFileUpload = (newDocuments) => {
    setDocuments(prev => [...prev, ...newDocuments]);
  };

  const handleSendMessage = async (message) => {
    const userMessage = { 
      id: Date.now(), 
      content: message, 
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I've analyzed your PDF document and found relevant information. The document appears to contain structured content that I can help you navigate and understand.",
        "Based on the PDF content, I can provide insights and answer your questions. The document seems well-organized with clear sections.",
        "I'm processing your PDF document. From what I can see, it contains valuable information that we can explore together through our conversation.",
        "Your PDF document has been successfully processed. I'm ready to help you extract information, summarize content, or answer specific questions about it."
      ];
      
      const aiMessage = { 
        id: Date.now() + 1, 
        content: responses[Math.floor(Math.random() * responses.length)],
        sender: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 2000);
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  if (showIntro) {
    return (
      <ThemeProvider>
        <SettingsProvider>
          <IntroPage onStartConversation={handleStartConversation} />
        </SettingsProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <SettingsProvider>
        <div className="app-container">
          <Sidebar
            activeMode={activeMode}
            setActiveMode={setActiveMode}
            documents={documents}
            onFileUpload={handleFileUpload}
            selectedDocument={selectedDocument}
            setSelectedDocument={setSelectedDocument}
          />
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            selectedDocument={selectedDocument}
            onClearChat={handleClearChat}
          />
        </div>
      </SettingsProvider>
    </ThemeProvider>
  );
}

export default App;