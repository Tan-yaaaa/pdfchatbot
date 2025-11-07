import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, FileText, Download, Trash2, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ChatInterface = ({ messages, onSendMessage, selectedDocument, onClearChat }) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const Message = ({ message }) => (
    <div className={`message ${message.sender}-message`}>
      <div className="message-avatar">
        {message.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
      </div>
      <div className="message-content">
        <div className="message-header">
          <span className="sender-name">
            {message.sender === 'user' ? 'You' : 'DOCUMIND'}
          </span>
        </div>
        <div className="message-text">
          {message.content}
        </div>
      </div>
    </div>
  );

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="chat-title">
            <div className="title-icon">
              <Bot size={20} />
            </div>
            <div>
              <h2>Chat with PDF</h2>
              {selectedDocument && (
                <div className="document-info">
                  <FileText size={14} />
                  <span>{selectedDocument.name}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="chat-actions">
            <button className="icon-button" onClick={toggleTheme}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="icon-button" onClick={onClearChat} disabled={messages.length === 0}>
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <div className="empty-chat-icon">
              <Bot size={48} />
            </div>
            <h3>Start a conversation with your PDFs</h3>
            <p>Upload PDF documents and ask questions to get intelligent responses from your content.</p>
            <div className="suggestions">
              <div className="suggestion-chip">Summarize the main points</div>
              <div className="suggestion-chip">Explain key concepts</div>
              <div className="suggestion-chip">Find specific information</div>
            </div>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((message) => (
              <Message key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="input-section">
        <div className="input-container">
          <div className="input-wrapper">
            <textarea
              className="message-input"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask anything about your PDF documents..."
              rows="1"
            />
            <button className="send-button" onClick={handleSend} disabled={!inputMessage.trim()}>
              <Send size={18} />
            </button>
          </div>
          <div className="input-footer">
            <span>Press Enter to send</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;