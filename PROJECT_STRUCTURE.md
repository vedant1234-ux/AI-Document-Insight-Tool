# AI Document Insight Tool - Project Structure

This document provides a comprehensive overview of the project structure, explaining the purpose and organization of each component.

## 📁 Root Directory Structure

```
full-stack-assignment/
├── README.md                    # Main project documentation
├── SETUP.md                     # Complete setup guide
├── PROJECT_STRUCTURE.md         # This file - project structure overview
├── start_backend.bat           # Windows backend startup script
├── start_frontend.bat          # Windows frontend startup script
├── start_backend.sh            # Unix/Linux/macOS backend startup script
├── start_frontend.sh           # Unix/Linux/macOS frontend startup script
├── backend/                     # FastAPI backend application
├── frontend/                    # React.js frontend application
└── docs/                        # Additional documentation (optional)
```

## 🐍 Backend Structure (`backend/`)

### Core Application Files
```
backend/
├── requirements.txt             # Python dependencies
├── env.example                 # Environment variables template
├── app/                        # Main application package
│   ├── __init__.py            # Package initialization
│   ├── main.py                # FastAPI application entry point
│   ├── database.py            # Database configuration and connection
│   ├── models.py              # SQLAlchemy database models
│   ├── api/                   # API endpoints package
│   │   ├── __init__.py        # API package initialization
│   │   └── endpoints.py       # REST API endpoint definitions
│   └── services/              # Business logic services
│       ├── __init__.py        # Services package initialization
│       ├── pdf_service.py     # PDF processing and text extraction
│       └── ai_service.py      # Sarvam AI integration service
└── uploads/                    # PDF file storage directory (auto-created)
```

### Backend Component Details

#### `app/main.py`
- **Purpose**: FastAPI application configuration and startup
- **Key Features**:
  - CORS middleware configuration
  - API route registration
  - Database initialization
  - Static file serving for uploads
  - Health check endpoint

#### `app/database.py`
- **Purpose**: Database connection and session management
- **Key Features**:
  - SQLite database configuration
  - SQLAlchemy engine setup
  - Session factory creation
  - Database dependency injection

#### `app/models.py`
- **Purpose**: Database schema definitions
- **Key Features**:
  - Document model with all necessary fields
  - Timestamp and metadata tracking
  - Analysis result storage
  - File information management

#### `app/api/endpoints.py`
- **Purpose**: REST API endpoint implementations
- **Key Endpoints**:
  - `POST /upload-resume`: PDF upload and analysis
  - `GET /insights/{id}`: Retrieve analysis results
  - `GET /history`: List all processed documents
  - `GET /health`: System health check

#### `app/services/pdf_service.py`
- **Purpose**: PDF processing and text analysis
- **Key Features**:
  - PDF text extraction using PyPDF2
  - Word frequency analysis
  - Stop word filtering
  - Text cleaning and normalization

#### `app/services/ai_service.py`
- **Purpose**: AI service integration
- **Key Features**:
  - Sarvam AI API communication
  - Fallback handling when AI fails
  - Health monitoring
  - Error handling and retry logic

## ⚛️ Frontend Structure (`frontend/`)

### Core Application Files
```
frontend/
├── package.json                # Node.js dependencies and scripts
├── public/                     # Static assets
│   └── index.html             # Main HTML template
├── src/                        # React source code
│   ├── index.js               # Application entry point
│   ├── index.css              # Global styles and utilities
│   ├── App.js                 # Main application component
│   ├── components/            # React component library
│   │   ├── FileUpload.js      # File upload with drag & drop
│   │   ├── DocumentHistory.js # Document history display
│   │   └── DocumentInsights.js # Analysis results viewer
│   └── services/              # API communication services
│       └── api.js             # HTTP client and API methods
└── README.md                  # Frontend-specific documentation
```

### Frontend Component Details

#### `src/App.js`
- **Purpose**: Main application container and state management
- **Key Features**:
  - Tab navigation between upload and history
  - Global state management
  - API health monitoring
  - Component coordination

#### `src/components/FileUpload.js`
- **Purpose**: File upload interface with drag & drop
- **Key Features**:
  - HTML5 drag and drop API
  - File validation (type and size)
  - Upload progress indication
  - Error handling and user feedback

#### `src/components/DocumentHistory.js`
- **Purpose**: Display and manage document history
- **Key Features**:
  - List all processed documents
  - Show analysis status (AI vs. fallback)
  - Quick access to document insights
  - Auto-refresh functionality

#### `src/components/DocumentInsights.js`
- **Purpose**: Display detailed analysis results
- **Key Features**:
  - Modal view for document insights
  - AI summary display
  - Fallback word analysis
  - Document metadata information

#### `src/services/api.js`
- **Purpose**: HTTP client and API communication
- **Key Features**:
  - Axios instance configuration
  - Request/response interceptors
  - Error handling and logging
  - API method abstractions

## 🔧 Configuration Files

### Environment Configuration
- **`backend/env.example`**: Template for environment variables
- **`backend/.env`**: Actual environment configuration (not in version control)
- **`frontend/package.json`**: Frontend dependencies and proxy configuration

### Startup Scripts
- **Windows**: `.bat` files for easy startup
- **Unix/Linux/macOS**: `.sh` shell scripts
- **Cross-platform**: Manual setup instructions in SETUP.md

## 🗄️ Database Schema

### Documents Table
```sql
CREATE TABLE documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename VARCHAR NOT NULL,
    original_filename VARCHAR NOT NULL,
    file_path VARCHAR NOT NULL,
    file_size INTEGER NOT NULL,
    upload_timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    extracted_text TEXT,
    ai_summary TEXT,
    fallback_words TEXT,  -- JSON string
    analysis_timestamp DATETIME,
    ai_success BOOLEAN DEFAULT FALSE
);
```

## 🔄 Data Flow

### 1. Document Upload Flow
```
User Upload → Frontend Validation → Backend API → File Storage → PDF Processing → AI Analysis → Database Storage → Response
```

### 2. Document Retrieval Flow
```
User Request → Frontend API Call → Backend Query → Database Retrieval → Data Processing → Frontend Display
```

### 3. Fallback Analysis Flow
```
AI Service Failure → Fallback Trigger → Word Frequency Analysis → Results Storage → User Notification
```

## 🚀 Development Workflow

### Backend Development
1. **Setup**: Create virtual environment and install dependencies
2. **Development**: Use `uvicorn --reload` for auto-restart
3. **Testing**: Access API docs at `/docs` endpoint
4. **Database**: SQLite database auto-created on startup

### Frontend Development
1. **Setup**: Install Node.js dependencies
2. **Development**: Use `npm start` for hot reloading
3. **Testing**: Browser-based testing with React DevTools
4. **API**: Proxy configuration for backend communication

## 📊 Key Metrics and Monitoring

### Backend Metrics
- API response times
- File processing success rates
- AI service availability
- Database performance

### Frontend Metrics
- Page load times
- API call success rates
- User interaction patterns
- Error frequency

## 🔒 Security Architecture

### File Upload Security
- File type validation (PDF only)
- File size limits (10MB max)
- Secure file storage
- Input sanitization

### API Security
- CORS configuration
- Rate limiting (future enhancement)
- Input validation
- Error message sanitization

## 🧪 Testing Strategy

### Backend Testing
- Unit tests for services
- Integration tests for API endpoints
- Database operation tests
- Error handling tests

### Frontend Testing
- Component unit tests
- User interaction tests
- API integration tests
- Cross-browser compatibility

## 🚀 Deployment Considerations

### Production Requirements
- Environment variable management
- Database backup strategies
- File storage optimization
- Monitoring and logging
- SSL/TLS configuration

### Scaling Considerations
- Database connection pooling
- File storage distribution
- Load balancing
- Caching strategies

## 📚 Documentation Structure

### User Documentation
- **README.md**: Project overview and quick start
- **SETUP.md**: Complete setup instructions
- **PROJECT_STRUCTURE.md**: This file - technical details

### Developer Documentation
- **API Documentation**: Auto-generated at `/docs` endpoint
- **Code Comments**: Inline documentation in source code
- **Component Documentation**: Frontend component descriptions

## 🔄 Version Control

### Git Structure
- **Main Branch**: Production-ready code
- **Feature Branches**: New functionality development
- **Release Tags**: Version milestones

### Ignored Files
- Environment files (`.env`)
- Database files (`*.db`)
- Upload directories
- Node modules
- Python cache files

This structure provides a solid foundation for a scalable, maintainable AI-powered document analysis application with clear separation of concerns and comprehensive documentation.

