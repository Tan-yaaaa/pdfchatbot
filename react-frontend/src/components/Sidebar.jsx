import React from 'react';
import { FileText, Upload, MessageCircle } from 'lucide-react';

const Sidebar = ({ 
  activeMode, 
  setActiveMode, 
  documents, 
  onFileUpload, 
  selectedDocument, 
  setSelectedDocument 
}) => {
  
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).filter(file => 
      file.type === 'application/pdf'
    );
    if (files.length > 0) {
      const newDocuments = files.map(file => ({
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        file: file
      }));
      onFileUpload(newDocuments);
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="app-brand">
          <div className="brand-icon">
            <FileText size={24} />
          </div>
          <div className="brand-text">
            <h1>DOCUMIND</h1>
            <p>PDF Intelligence</p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <MessageCircle size={16} />
          <span>Processing Mode</span>
        </div>
        <div className="mode-selector">
          <button
            className={`mode-button ${activeMode === 'single' ? 'active' : ''}`}
            onClick={() => setActiveMode('single')}
          >
            Single PDF
          </button>
          <button
            className={`mode-button ${activeMode === 'multiple' ? 'active' : ''}`}
            onClick={() => setActiveMode('multiple')}
          >
            Multiple PDFs
          </button>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <Upload size={16} />
          <span>Upload Documents</span>
        </div>
        <div className="upload-area" onClick={() => document.getElementById('file-input').click()}>
          <div className="upload-icon">📄</div>
          <div className="upload-text">Upload PDF Files</div>
          <div className="upload-subtext">Drag & drop or click to browse</div>
          <input
            id="file-input"
            type="file"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      <div className="section document-list-section">
        <div className="section-header">
          <span>Documents ({documents.length})</span>
        </div>
        <div className="document-list">
          {documents.length === 0 ? (
            <div className="empty-state">
              <p>No documents uploaded yet</p>
              <small>Upload PDF files to start chatting</small>
            </div>
          ) : (
            documents.map((doc) => (
              <div
                key={doc.id}
                className={`document-item ${selectedDocument?.id === doc.id ? 'active' : ''}`}
                onClick={() => setSelectedDocument(doc)}
              >
                <div className="document-icon">📄</div>
                <div className="document-info">
                  <div className="document-name">{doc.name}</div>
                  <div className="document-meta">
                    {Math.round(doc.size / 1024)} KB • PDF
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;