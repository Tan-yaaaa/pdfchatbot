import React, { useState, useEffect } from "react";
import { FileText, MessageCircle, ArrowRight } from "lucide-react";

const IntroPage = ({ onStartConversation }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="modern-intro">
      {/* Background gradients */}
      <div className="bg-gradients">
        <div className="gradient gradient-1"></div>
        <div className="gradient gradient-2"></div>
        <div className="gradient gradient-3"></div>
      </div>

      <div className={`modern-container ${isVisible ? "visible" : ""}`}>
        {/* LEFT CONTENT */}
        <div className="content-wrapper">
          <div className="brand-section">
            <div className="brand-logo">
              <FileText size={24} />
            </div>
            <div>
              <h1 className="brand-name">DocuMind</h1>
              <p className="brand-sub">AI Document Intelligence</p>
            </div>
          </div>

          <h2 className="main-heading">
            Transform Your{" "}
            <span className="highlight">Documents into Conversations</span>
          </h2>

          <p className="description">
            Upload your PDFs and chat with AI to get instant answers,
            summaries, and insights. Experience the future of document
            interaction.
          </p>

          <button className="cta-btn" onClick={onStartConversation}>
            <MessageCircle size={18} />
            <span>Start Intelligent Conversation</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* RIGHT SIDE - CHAT PREVIEW */}
        <div className="chat-preview">
          <div className="chat-header">
            <div className="chat-avatar">
              <FileText size={18} />
            </div>
            <div>
              <h4>DocuMind AI</h4>
              <p>Ready to analyze your document</p>
            </div>
          </div>

          <div className="chat-bubbles">
            <div className="user-bubble">
              Can you summarize this research paper?
            </div>
            <div className="ai-bubble">
              I’ve analyzed the document and found key insights...
            </div>
            <div className="user-bubble">What are the main sections?</div>
            <div className="typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      {/* -------- CSS -------- */}
      <style jsx>{`
        /* Background */
        .modern-intro {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #f9f9ff, #ffffff);
          padding: 3rem 1.5rem;
        }

        .bg-gradients {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: -1;
        }

        .gradient {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.25;
        }

        .gradient-1 {
          width: 400px;
          height: 400px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          top: 10%;
          left: 10%;
        }

        .gradient-2 {
          width: 300px;
          height: 300px;
          background: linear-gradient(135deg, #f093fb, #f5576c);
          bottom: 15%;
          right: 10%;
        }

        .gradient-3 {
          width: 250px;
          height: 250px;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          top: 50%;
          left: 65%;
        }

        /* Layout */
        .modern-container {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 4rem;
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s ease;
        }

        .modern-container.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Left */
        .content-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .brand-logo {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .brand-name {
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .brand-sub {
          font-size: 0.9rem;
          color: #777;
          margin: 0;
        }

        .main-heading {
          font-size: 2.6rem;
          font-weight: 800;
          line-height: 1.2;
          color: #222;
        }

        .highlight {
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #555;
          max-width: 480px;
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.9rem 1.5rem;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
          transition: all 0.3s ease;
          margin-top: 1rem;
          width: fit-content;
        }

        .cta-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(118, 75, 162, 0.45);
        }

        /* Right Chat Preview */
        .chat-preview {
          background: rgba(255, 255, 255, 0.8);
          border-radius: 18px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          padding: 1.5rem;
          max-width: 360px;
          margin: 0 auto;
        }

        .chat-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          border-bottom: 1px solid #eee;
          padding-bottom: 0.8rem;
          margin-bottom: 1.2rem;
        }

        .chat-avatar {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .chat-header h4 {
          margin: 0;
          font-size: 1rem;
          font-weight: 700;
          color: #222;
        }

        .chat-header p {
          margin: 0;
          font-size: 0.8rem;
          color: #777;
        }

        .chat-bubbles {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }

        .user-bubble {
          align-self: flex-end;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 0.6rem 1rem;
          border-radius: 12px 12px 0 12px;
          max-width: 80%;
          font-size: 0.9rem;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .ai-bubble {
          align-self: flex-start;
          background: #f1f3f7;
          color: #333;
          padding: 0.6rem 1rem;
          border-radius: 12px 12px 12px 0;
          max-width: 80%;
          font-size: 0.9rem;
        }

        .typing {
          display: flex;
          gap: 0.25rem;
          padding: 0.4rem 1rem;
          background: #f1f3f7;
          border-radius: 12px;
          width: fit-content;
        }

        .typing span {
          width: 6px;
          height: 6px;
          background: #aaa;
          border-radius: 50%;
          animation: bounce 1.2s infinite;
        }

        .typing span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-5px);
          }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .modern-container {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
          .content-wrapper {
            align-items: center;
          }
          .cta-btn {
            margin: 1rem auto 0;
          }
          .chat-preview {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default IntroPage;
