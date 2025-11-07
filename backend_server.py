from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import os
import json
from app_backend import OptimizedMultiDocRAG
from pathlib import Path
import uvicorn
import shutil

app = FastAPI(title="Document Chat API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global RAG instance
rag_system = None
DOC_CACHE_DIR = "./doc_cache"
Path(DOC_CACHE_DIR).mkdir(exist_ok=True)

@app.post("/upload")
async def upload_files(files: list[UploadFile] = File(...)):
    """Handle file uploads"""
    saved_files = []
    
    for file in files:
        # Secure filename
        filename = file.filename.replace("..", "").replace("/", "").replace("\\", "")
        file_path = os.path.join(DOC_CACHE_DIR, filename)
        
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        saved_files.append({
            "name": filename,
            "path": file_path,
            "size": len(content)
        })
    
    return {"status": "success", "uploaded_files": saved_files}

@app.post("/process")
async def process_documents(payload: dict):
    """Process uploaded documents"""
    global rag_system
    
    try:
        file_paths = payload.get("file_paths", [])
        processing_mode = payload.get("processing_mode", "single")
        
        rag_system = OptimizedMultiDocRAG(
            model_name="all-MiniLM-L6-v2",
            cache_dir=DOC_CACHE_DIR,
            max_words=150,
            overlap=30,
        )
        
        if processing_mode == "single" and file_paths:
            rag_system.process_document(file_paths[0], force_reprocess=False)
        else:
            rag_system.process_multiple_documents(file_paths, force_reprocess=False)
        
        # Get document info
        doc_info = rag_system.get_document_info()
        
        return {
            "status": "success", 
            "message": f"Processed {len(file_paths)} document(s)",
            "document_info": doc_info
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")

@app.post("/ask")
async def ask_question(payload: dict):
    """Ask question and stream response"""
    global rag_system
    
    if not rag_system:
        raise HTTPException(status_code=400, detail="No documents processed")
    
    question = payload.get("question", "")
    if not question:
        raise HTTPException(status_code=400, detail="Question is required")
    
    def generate():
        try:
            for chunk in rag_system.generate_response_stream(question):
                yield f"data: {json.dumps({'content': chunk, 'type': 'chunk'})}\n\n"
            yield f"data: {json.dumps({'type': 'complete'})}\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'error': str(e), 'type': 'error'})}\n\n"
    
    return StreamingResponse(
        generate(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
        }
    )

@app.get("/documents")
async def get_documents_info():
    """Get info about processed documents"""
    global rag_system
    if not rag_system:
        return {"documents": []}
    
    try:
        info = rag_system.get_document_info()
        return {"info": info}
    except Exception as e:
        return {"info": f"Document info not available: {str(e)}"}

@app.post("/clear")
async def clear_chat():
    """Clear chat history"""
    global rag_system
    return {"status": "success", "message": "Chat cleared"}

@app.post("/clear-all")
async def clear_all():
    """Clear all documents and reset"""
    global rag_system
    rag_system = None
    
    # Clear cache directory
    if os.path.exists(DOC_CACHE_DIR):
        shutil.rmtree(DOC_CACHE_DIR)
    Path(DOC_CACHE_DIR).mkdir(exist_ok=True)
    
    return {"status": "success", "message": "All documents cleared"}

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "rag_loaded": rag_system is not None}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)