import React from 'react';

const DocumentList = ({ documents, selectedDocument, setSelectedDocument }) => {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (documents.length === 0) {
    return (
      <div className="document-list">
        <div className="empty-state">
          <p>No documents uploaded yet</p>
          <small>Upload PDF files to start chatting</small>
        </div>
      </div>
    );
  }

  return (
    <div className="document-list">
      <div className="document-list-header">
        <h3>Uploaded Documents ({documents.length})</h3>
      </div>
      {documents.map((doc) => (
        <div
          key={doc.id}
          className={`document-item ${selectedDocument?.id === doc.id ? 'active' : ''}`}
          onClick={() => setSelectedDocument(doc)}
        >
          <div className="document-icon">📄</div>
          <div className="document-info">
            <div className="document-name">{doc.name}</div>
            <div className="document-meta">
              {formatFileSize(doc.size)} • {doc.uploadDate}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentList;