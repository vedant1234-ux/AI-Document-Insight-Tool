# AI-Powered Document Insight Tool

A full-stack application that provides intelligent document analysis using Sarvam AI, with fallback to word frequency analysis when AI services are unavailable.

## 🏗️ Project Architecture

```
full-stack-assignment/
├── backend/                 # FastAPI backend service
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py         # FastAPI application entry point
│   │   ├── models.py       # Database models
│   │   ├── database.py     # Database configuration
│   │   ├── services/       # Business logic services
│   │   └── api/            # API endpoints
│   ├── requirements.txt    # Python dependencies
│   └── uploads/            # PDF storage directory
├── frontend/               # React.js frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service calls
│   │   └── App.js         # Main application component
│   ├── package.json
│   └── README.md
└── docs/                   # Documentation and diagrams
```

## 🚀 Features

- **Document Upload**: PDF file upload with drag-and-drop support
- **AI Analysis**: Integration with Sarvam AI for intelligent document summarization
- **Fallback Analysis**: Word frequency analysis when AI services are unavailable
- **Document History**: Persistent storage and retrieval of all processed documents
- **Modern UI**: Responsive React.js interface with real-time feedback

## 🛠️ Technology Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **SQLite**: Lightweight database for document storage
- **PyPDF2**: PDF text extraction
- **SQLAlchemy**: Database ORM
- **Pydantic**: Data validation

### Frontend
- **React.js**: Component-based UI framework
- **Axios**: HTTP client for API communication
- **Tailwind CSS**: Utility-first CSS framework

### AI Integration
- **Sarvam AI**: Primary AI service for document analysis
- **Fallback**: Custom word frequency analysis

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- Sarvam AI account and API credentials

## 🚀 Quick Start

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   ```bash
   # Create .env file with your Sarvam AI credentials
    SARVAM_AI_API_KEY=your_api_key_here
   SARVAM_AI_API_URL=https://api.sarvam.ai
   ```

5. Run the backend server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 API Endpoints

### POST /upload-resume
Upload a PDF document for analysis.

**Request:**
- Content-Type: multipart/form-data
- Body: PDF file

**Response:**
```json
{
  "id": "document_id",
  "filename": "resume.pdf",
  "summary": "AI-generated summary or null",
  "fallback_words": ["word1", "word2", "word3", "word4", "word5"],
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### GET /insights/{document_id}
Retrieve analysis results for a specific document.

### GET /history
Get list of all processed documents.

## 🔄 Workflow

1. **Document Upload**: User uploads PDF via frontend
2. **Text Extraction**: Backend extracts text using PyPDF2
3. **AI Analysis**: Attempts to get summary from Sarvam AI
4. **Fallback**: If AI fails, performs word frequency analysis
5. **Storage**: Saves results to SQLite database
6. **Response**: Returns analysis results to frontend
7. **History**: Updates document history for future reference

## 🧪 Testing

### Backend Testing
```bash
cd backend
pytest
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚨 Error Handling

- **AI Service Unavailable**: Automatic fallback to word frequency analysis
- **Invalid File Format**: Clear error messages for unsupported file types
- **Upload Failures**: Graceful degradation with user feedback
- **Database Errors**: Retry mechanisms and error logging

## 🔒 Security Considerations

- File type validation (PDF only)
- File size limits
- Secure file storage
- API rate limiting
- Input sanitization

## 📈 Performance Optimizations

- Asynchronous file processing
- Database connection pooling
- Frontend caching strategies
- Lazy loading for document history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Review existing issues
3. Create a new issue with detailed information

## 🔮 Future Enhancements

- Support for multiple file formats (DOCX, TXT)
- Advanced AI models integration
- Real-time collaboration features
- Cloud storage integration
- Advanced analytics dashboard
