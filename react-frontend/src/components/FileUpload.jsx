import React, { useRef, useState } from 'react';

const FileUpload = ({ onFileUpload }) => {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf'
    );
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).filter(
      file => file.type === 'application/pdf'
    );
    if (files.length > 0) {
      onFileUpload(files);
      e.target.value = ''; // Reset input
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="file-upload">
      <div
        className={`upload-area ${isDragOver ? 'drag-over' : ''}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-icon">📄</div>
        <div className="upload-text">Upload PDF Files</div>
        <div className="upload-subtext">Drag & drop or click to browse</div>
        <input
          type="file"
          ref={fileInputRef}
          accept=".pdf"
          multiple
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>
      // Add this after the FileUpload component in the sidebar:
{documents.length === 0 && (
  <div className="welcome-message">
    <h3>No documents yet</h3>
    <p>Upload PDF files to start chatting with your documents</p>
  </div>
)}
    </div>
  );
};

export default FileUpload;