import React, { useState, useEffect } from 'react';
import { Brain, FileText, History, Upload, X } from 'lucide-react';
import FileUpload from './components/FileUpload';
import DocumentHistory from './components/DocumentHistory';
import DocumentInsights from './components/DocumentInsights';
import { healthService } from './services/api';

function App() {
    const [activeTab, setActiveTab] = useState('upload');
    const [selectedDocumentId, setSelectedDocumentId] = useState(null);
    const [showInsights, setShowInsights] = useState(false);
    const [apiHealth, setApiHealth] = useState(null);
    const [lastUploadResult, setLastUploadResult] = useState(null);

    useEffect(() => {
        checkApiHealth();
    }, []);

    const checkApiHealth = async () => {
        try {
            const health = await healthService.checkHealth();
            setApiHealth(health);
        } catch (error) {
            console.error('Failed to check API health:', error);
            setApiHealth({ status: 'error', error: 'Failed to connect to API' });
        }
    };

    const handleUploadSuccess = (result) => {
        setLastUploadResult(result);
        setActiveTab('history');
        // Auto-refresh history after successful upload
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    };

    const handleUploadError = (error) => {
        console.error('Upload error:', error);
        // Error handling is done in the FileUpload component
    };

    const handleViewDocument = (documentId) => {
        setSelectedDocumentId(documentId);
        setShowInsights(true);
    };

    const handleCloseInsights = () => {
        setShowInsights(false);
        setSelectedDocumentId(null);
    };

    const getTabIcon = (tabName) => {
        switch (tabName) {
            case 'upload':
                return <Upload className="h-5 w-5" />;
            case 'history':
                return <History className="h-5 w-5" />;
            default:
                return null;
        }
    };

    const getTabLabel = (tabName) => {
        switch (tabName) {
            case 'upload':
                return 'Upload Document';
            case 'history':
                return 'Document History';
            default:
                return tabName;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="container">
                    {/* Main Header Content - Centered */}
                    <div className="flex flex-col items-center py-6 relative">
                        {/* API Status - Flush Right */}
                        <div className="absolute top-4 right-0 flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${apiHealth?.status === 'healthy' ? 'bg-green-500' :
                                apiHealth?.status === 'unavailable' ? 'bg-yellow-500' : 'bg-red-500'
                                }`}></div>
                            <span className="text-sm text-gray-600">
                                {apiHealth?.status === 'healthy' ? 'API Online' :
                                    apiHealth?.status === 'unavailable' ? 'AI Unavailable' : 'API Offline'}
                            </span>
                        </div>

                        {/* Title and Icon - Centered */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-600 p-1 rounded-lg flex items-center justify-center">
                                <Brain className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                AI Document Insight Tool
                            </h1>
                        </div>

                        {/* Subtitle - Centered */}
                        <p className="text-gray-600 text-lg mb-6">
                            Intelligent document analysis with Sarvam AI
                        </p>

                        {/* Navigation Tabs - Centered */}
                        <nav className="flex space-x-8">
                            {['upload', 'history'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex items-center gap-2 py-3 px-4 border-b-2 font-medium text-sm transition-colors rounded-t-lg ${activeTab === tab
                                        ? 'border-blue-500 text-blue-600 bg-blue-50'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    {getTabIcon(tab)}
                                    {getTabLabel(tab)}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container py-6">
                {/* Success Message from Upload */}
                {lastUploadResult && (
                    <div className="alert alert-success mb-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <FileText className="h-5 w-5" />
                                <span>
                                    <strong>{lastUploadResult.filename}</strong> uploaded successfully!
                                    {lastUploadResult.ai_success
                                        ? ' AI analysis completed.'
                                        : ' Using fallback word analysis.'}
                                </span>
                            </div>
                            <button
                                onClick={() => setLastUploadResult(null)}
                                className="text-green-600 hover:text-green-800"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Tab Content */}
                {activeTab === 'upload' && (
                    <FileUpload
                        onUploadSuccess={handleUploadSuccess}
                        onUploadError={handleUploadError}
                    />
                )}

                {activeTab === 'history' && (
                    <DocumentHistory
                        onViewDocument={handleViewDocument}
                    />
                )}

                {/* Document Insights Modal */}
                {showInsights && selectedDocumentId && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                            <DocumentInsights
                                documentId={selectedDocumentId}
                                onClose={handleCloseInsights}
                            />
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-auto">
                <div className="container py-4">
                    <div className="text-center text-gray-500 text-sm">
                        <p>AI Document Insight Tool - Powered by Sarvam AI</p>
                        <p className="mt-0.5">
                            {apiHealth?.ai_service?.status === 'healthy'
                                ? 'AI Service: Online'
                                : apiHealth?.ai_service?.status === 'unavailable'
                                    ? 'AI Service: Unavailable (using fallback)'
                                    : 'AI Service: Unknown'}
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;

