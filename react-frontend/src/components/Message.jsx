import React from 'react';
import { User, Bot, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const Message = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className={`message ${message.sender}-message`}>
      <div className="message-avatar">
        {message.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
      </div>
      <div className="message-content">
        <div className="message-header">
          <span className="sender-name">
            {message.sender === 'user' ? 'You' : 'DOCUMIND'}
          </span>
          <button 
            className="copy-button"
            onClick={handleCopy}
            title="Copy message"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
        <div className="message-text">
          {message.content}
        </div>
      </div>
    </div>
  );
};

export default Message;