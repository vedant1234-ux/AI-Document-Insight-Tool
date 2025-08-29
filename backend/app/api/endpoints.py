from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import List, Optional
import json
import os
import uuid
from datetime import datetime

from ..database import get_db
from ..models import Document
from ..services.pdf_service import PDFService
from ..services.ai_service import AIService

router = APIRouter()

# Initialize services
ai_service = AIService()

# Ensure uploads directory exists
UPLOADS_DIR = "uploads"
os.makedirs(UPLOADS_DIR, exist_ok=True)

@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a PDF resume for analysis
    """
    try:
        # Validate file type
        if not file.filename.lower().endswith('.pdf'):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only PDF files are allowed"
            )
        
        # Validate file size (max 10MB)
        if file.size > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="File size must be less than 10MB"
            )
        
        # Generate unique filename
        file_extension = os.path.splitext(file.filename)[1]
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(UPLOADS_DIR, unique_filename)
        
        # Save file
        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
        
        # Create document record
        document = Document(
            filename=unique_filename,
            original_filename=file.filename,
            file_path=file_path,
            file_size=file.size
        )
        db.add(document)
        db.commit()
        db.refresh(document)
        
        # Process PDF
        try:
            extracted_text, fallback_words = PDFService.process_pdf(file_path)
            
            # Update document with extracted text and fallback words
            document.extracted_text = extracted_text
            document.fallback_words = json.dumps(fallback_words)
            
            # Try AI analysis
            ai_summary = None
            if ai_service.is_available():
                ai_summary = await ai_service.analyze_document(extracted_text, file.filename)
            
            # Update document with AI results
            if ai_summary:
                document.ai_summary = ai_summary
                document.ai_success = True
            else:
                document.ai_success = False
            
            document.analysis_timestamp = datetime.utcnow()
            db.commit()
            
            # Prepare response
            response_data = {
                "id": document.id,
                "filename": file.filename,
                "summary": ai_summary,
                "fallback_words": fallback_words,
                "timestamp": document.upload_timestamp.isoformat(),
                "ai_success": document.ai_success
            }
            
            return JSONResponse(
                status_code=status.HTTP_200_OK,
                content=response_data
            )
            
        except Exception as e:
            # If PDF processing fails, update document status
            document.extracted_text = None
            document.fallback_words = json.dumps([])
            document.ai_success = False
            db.commit()
            
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to process PDF: {str(e)}"
            )
            
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Upload failed: {str(e)}"
        )

@router.get("/insights/{document_id}")
async def get_insights(document_id: int, db: Session = Depends(get_db)):
    """
    Get analysis insights for a specific document
    """
    try:
        document = db.query(Document).filter(Document.id == document_id).first()
        
        if not document:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document not found"
            )
        
        # Parse fallback words from JSON string
        fallback_words = []
        if document.fallback_words:
            try:
                fallback_words = json.loads(document.fallback_words)
            except json.JSONDecodeError:
                fallback_words = []
        
        response_data = {
            "id": document.id,
            "filename": document.original_filename,
            "summary": document.ai_summary,
            "fallback_words": fallback_words,
            "upload_timestamp": document.upload_timestamp.isoformat(),
            "analysis_timestamp": document.analysis_timestamp.isoformat() if document.analysis_timestamp else None,
            "ai_success": document.ai_success,
            "file_size": document.file_size
        }
        
        return response_data
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve insights: {str(e)}"
        )

@router.get("/history")
async def get_history(db: Session = Depends(get_db)):
    """
    Get list of all processed documents
    """
    try:
        documents = db.query(Document).order_by(Document.upload_timestamp.desc()).all()
        
        history = []
        for doc in documents:
            # Parse fallback words
            fallback_words = []
            if doc.fallback_words:
                try:
                    fallback_words = json.loads(doc.fallback_words)
                except json.JSONDecodeError:
                    fallback_words = []
            
            history.append({
                "id": doc.id,
                "filename": doc.original_filename,
                "upload_timestamp": doc.upload_timestamp.isoformat(),
                "analysis_timestamp": doc.analysis_timestamp.isoformat() if doc.analysis_timestamp else None,
                "ai_success": doc.ai_success,
                "file_size": doc.file_size,
                "has_summary": bool(doc.ai_summary),
                "fallback_words_count": len(fallback_words)
            })
        
        return {"documents": history}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve history: {str(e)}"
        )

@router.get("/health")
async def health_check():
    """
    Health check endpoint
    """
    try:
        # Check AI service health
        ai_health = await ai_service.health_check()
        
        return {
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat(),
            "ai_service": ai_health,
            "uploads_directory": os.path.exists(UPLOADS_DIR)
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "error": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }

