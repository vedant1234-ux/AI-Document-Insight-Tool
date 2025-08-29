# AI Document Insight Tool - Complete Setup Guide

This guide will walk you through setting up the complete AI-powered document insight tool from scratch.

## 🎯 Project Overview

The AI Document Insight Tool is a full-stack application that provides intelligent document analysis using Sarvam AI, with automatic fallback to word frequency analysis when AI services are unavailable.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React.js      │    │   FastAPI       │    │   Sarvam AI     │
│   Frontend      │◄──►│   Backend       │◄──►│   API Service   │
│   (Port 3000)   │    │   (Port 8000)   │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   SQLite        │
                       │   Database      │
                       │   (Local)       │
                       └─────────────────┘
```

## 📋 Prerequisites

### System Requirements
- **Operating System**: Windows 10+, macOS 10.14+, or Ubuntu 18.04+
- **Python**: 3.8 or higher
- **Node.js**: 16.0 or higher
- **npm**: 8.0 or higher (comes with Node.js)
- **Git**: For version control

### Software Installation

#### 1. Python Installation
- **Windows**: Download from [python.org](https://python.org)
- **macOS**: Use Homebrew: `brew install python`
- **Ubuntu**: `sudo apt update && sudo apt install python3 python3-pip`

#### 2. Node.js Installation
- **Windows/macOS**: Download from [nodejs.org](https://nodejs.org)
- **Ubuntu**: `curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash - && sudo apt-get install -y nodejs`

#### 3. Git Installation
- **Windows**: Download from [git-scm.com](https://git-scm.com)
- **macOS**: `brew install git`
- **Ubuntu**: `sudo apt install git`

## 🚀 Quick Start (Automated)

### Windows Users
1. Double-click `start_backend.bat` to start the backend
2. Open a new terminal and double-click `start_frontend.bat` to start the frontend
3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Unix/Linux/macOS Users
1. Make scripts executable: `chmod +x start_backend.sh start_frontend.sh`
2. Start backend: `./start_backend.sh`
3. Open a new terminal and start frontend: `./start_frontend.sh`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔧 Manual Setup (Step by Step)

### Step 1: Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   # Windows
   python -m venv venv
   
   # Unix/Linux/macOS
   python3 -m venv venv
   ```

3. **Activate virtual environment**:
   ```bash
   # Windows
   venv\Scripts\activate
   
   # Unix/Linux/macOS
   source venv/bin/activate
   ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables**:
   ```bash
   # Copy the example file
   cp env.example .env
   
   # Edit .env with your Sarvam AI credentials
   # SARVAM_AI_API_KEY=sk_x2cz7ldd_oHjrFMnzMUYmCbNXrIgYJV95
   ```

6. **Start the backend server**:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

7. **Verify backend is running**:
   - Open [http://localhost:8000](http://localhost:8000)
   - You should see the API welcome message
   - API docs available at [http://localhost:8000/docs](http://localhost:8000/docs)

### Step 2: Frontend Setup

1. **Open a new terminal and navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Verify frontend is running**:
   - Open [http://localhost:3000](http://localhost:3000)
   - You should see the AI Document Insight Tool interface

## 🔑 Sarvam AI Setup

### 1. Create Sarvam AI Account
- Visit [Sarvam AI](https://sarvam.ai) (or the specified platform)
- Sign up for an account
- Navigate to API section to get your API key

### 2. Configure API Key
- Copy your API key from Sarvam AI dashboard
- Edit the `backend/.env` file:
  ```env
  SARVAM_AI_API_KEY=sk_x2cz7ldd_oHjrFMnzMUYmCbNXrIgYJV95
  SARVAM_AI_API_URL=https://api.sarvam.ai
  ```

### 3. Test AI Integration
- Upload a PDF document through the frontend
- Check if AI analysis is working
- If AI fails, the system will automatically use fallback analysis

## 🧪 Testing the Application

### 1. Backend Health Check
```bash
curl http://localhost:8000/api/v1/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00Z",
  "ai_service": {
    "status": "healthy",
    "response_time": 0.123
  },
  "uploads_directory": true
}
```

### 2. Frontend Functionality
- **File Upload**: Try uploading a PDF file
- **AI Analysis**: Check if AI summary is generated
- **Fallback**: Test with AI service disabled
- **History**: Verify document history persistence

### 3. API Endpoints Test
```bash
# Get document history
curl http://localhost:8000/api/v1/history

# Upload a test PDF (replace with actual file path)
curl -X POST -F "file=@test.pdf" http://localhost:8000/api/v1/upload-resume
```

## 🚨 Troubleshooting

### Common Issues

#### Backend Issues
1. **Port 8000 already in use**:
   ```bash
   # Windows
   netstat -ano | findstr :8000
   taskkill /PID <PID> /F
   
   # Unix/Linux/macOS
   lsof -ti:8000 | xargs kill -9
   ```

2. **Database errors**:
   ```bash
   # Remove existing database
   rm backend/documents.db
   # Restart backend
   ```

3. **Import errors**:
   ```bash
   # Ensure virtual environment is activated
   # Reinstall dependencies
   pip install -r requirements.txt --force-reinstall
   ```

#### Frontend Issues
1. **Port 3000 already in use**:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Unix/Linux/macOS
   lsof -ti:3000 | xargs kill -9
   ```

2. **API connection failed**:
   - Ensure backend is running on port 8000
   - Check CORS configuration
   - Verify network connectivity

3. **Build errors**:
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

### Performance Issues
1. **Slow PDF processing**:
   - Check file size (max 10MB)
   - Ensure sufficient system resources
   - Monitor backend logs

2. **Frontend lag**:
   - Check browser console for errors
   - Verify API response times
   - Monitor network requests

## 🔒 Security Considerations

### Production Deployment
1. **Environment Variables**:
   - Never commit `.env` files to version control
   - Use secure secret management
   - Rotate API keys regularly

2. **File Upload Security**:
   - Implement file type validation
   - Set appropriate file size limits
   - Scan uploaded files for malware

3. **API Security**:
   - Implement rate limiting
   - Add authentication/authorization
   - Use HTTPS in production

## 📈 Monitoring and Logs

### Backend Logs
- Check console output for errors
- Monitor API response times
- Watch for failed AI requests

### Frontend Logs
- Open browser developer tools
- Check Console tab for errors
- Monitor Network tab for API calls

### Database Monitoring
- Check SQLite database size
- Monitor document count
- Verify data integrity

## 🚀 Next Steps

### Enhancements
1. **User Authentication**: Add login/signup functionality
2. **File Formats**: Support DOCX, TXT, and other formats
3. **Advanced AI**: Integrate multiple AI services
4. **Cloud Storage**: Move to cloud-based file storage
5. **Real-time Updates**: Implement WebSocket notifications

### Deployment
1. **Docker**: Containerize the application
2. **Cloud Platform**: Deploy to AWS, Azure, or GCP
3. **CI/CD**: Set up automated deployment pipeline
4. **Monitoring**: Add application performance monitoring

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://reactjs.org/docs/)
- [Sarvam AI Documentation](https://docs.sarvam.ai)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)

## 🆘 Getting Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review error logs and console output
3. Verify all prerequisites are met
4. Check network connectivity and firewall settings
5. Ensure all services are running on correct ports

For additional support, please refer to the main README.md file or create an issue in the project repository.
