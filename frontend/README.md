# AI Document Insight Tool - Frontend

A modern React.js frontend for the AI-powered document insight tool, featuring drag-and-drop file uploads, real-time analysis results, and document history management.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with intuitive navigation
- **Drag & Drop Upload**: Easy PDF file upload with visual feedback
- **Real-time Processing**: Live status updates during document analysis
- **Document History**: Persistent storage and retrieval of all processed documents
- **AI Integration Status**: Real-time monitoring of Sarvam AI service availability
- **Fallback Handling**: Graceful degradation when AI services are unavailable
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Technology Stack

- **React 18**: Latest React with hooks and modern patterns
- **CSS3**: Custom utility classes and responsive design
- **Axios**: HTTP client for API communication
- **Lucide React**: Beautiful, consistent icons
- **Modern JavaScript**: ES6+ features and async/await

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
│   └── index.html         # Main HTML template
├── src/
│   ├── components/        # React components
│   │   ├── FileUpload.js      # File upload with drag & drop
│   │   ├── DocumentHistory.js # Document history display
│   │   └── DocumentInsights.js # Analysis results viewer
│   ├── services/          # API services
│   │   └── api.js         # HTTP client and API methods
│   ├── App.js             # Main application component
│   ├── index.js           # Application entry point
│   └── index.css          # Global styles and utilities
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on port 8000

### Installation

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

### Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## 🎨 Component Architecture

### FileUpload Component
- Handles PDF file selection via drag & drop or file picker
- Validates file type and size
- Shows upload progress and status
- Integrates with backend upload API

### DocumentHistory Component
- Displays list of all processed documents
- Shows analysis status (AI vs. fallback)
- Provides quick access to document insights
- Auto-refreshes after new uploads

### DocumentInsights Component
- Modal view for detailed analysis results
- Displays AI-generated summaries
- Shows fallback word frequency analysis
- Handles loading states and errors

### App Component
- Main application container
- Manages navigation between tabs
- Handles global state and API health
- Coordinates component interactions

## 🔧 Configuration

### API Endpoints
The frontend is configured to communicate with the backend API at `/api/v1`. The proxy setting in `package.json` automatically forwards requests to `http://localhost:8000` during development.

### Environment Variables
For production deployment, you may want to set:
- `REACT_APP_API_BASE_URL`: Backend API base URL
- `REACT_APP_ENVIRONMENT`: Environment name (development/production)

## 🎯 Key Features Implementation

### Drag & Drop File Upload
- Uses HTML5 drag and drop API
- Visual feedback during drag operations
- File validation before upload
- Progress indication during processing

### Real-time Status Updates
- API health monitoring
- Upload progress tracking
- Analysis status updates
- Error handling with user feedback

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Adaptive component sizing

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 🚨 Error Handling

- **Network Errors**: Graceful fallback with retry options
- **API Errors**: User-friendly error messages
- **File Validation**: Clear feedback for invalid files
- **Loading States**: Visual indicators for async operations

## 🔒 Security Considerations

- File type validation (PDF only)
- File size limits enforced
- Input sanitization
- CORS configuration for API calls

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Performance Optimizations

- Lazy loading of components
- Efficient state management
- Optimized re-renders
- Minimal bundle size

## 🤝 Contributing

1. Follow the existing code style
2. Add tests for new functionality
3. Update documentation as needed
4. Test on multiple browsers

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Ensure backend is running on port 8000
   - Check CORS configuration
   - Verify network connectivity

2. **File Upload Issues**
   - Check file size (max 10MB)
   - Ensure file is PDF format
   - Verify backend storage permissions

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

### Getting Help

- Check the browser console for error messages
- Verify API endpoints are accessible
- Review backend logs for server-side issues

