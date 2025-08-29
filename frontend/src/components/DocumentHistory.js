import React, { useState, useEffect } from 'react';
import { Clock, FileText, Brain, BarChart3, Eye, Calendar, AlertCircle } from 'lucide-react';
import { documentService } from '../services/api';

const DocumentHistory = ({ onViewDocument }) => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            setLoading(true);
            const result = await documentService.getHistory();
            setDocuments(result.documents || []);
            setError(null);
        } catch (err) {
            console.error('Failed to load history:', err);
            setError('Failed to load document history. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (e) {
            return 'Invalid Date';
        }
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getStatusIcon = (aiSuccess) => {
        return aiSuccess ? (
            <Brain className="h-5 w-5 text-green-500" title="AI Analysis Successful" />
        ) : (
            <BarChart3 className="h-5 w-5 text-blue-500" title="Fallback Analysis Used" />
        );
    };

    if (loading) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document History</h2>
                </div>
                <div className="text-center p-8">
                    <div className="loading mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading document history...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document History</h2>
                </div>
                <div className="alert alert-error">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        <span>{error}</span>
                    </div>
                    <button
                        onClick={loadHistory}
                        className="btn btn-primary mt-3"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (documents.length === 0) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document History</h2>
                </div>
                <div className="text-center p-8">
                    <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg mb-2">No documents processed yet</p>
                    <p className="text-gray-400 text-sm">
                        Upload your first PDF document to get started
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-header pb-3">
                <div className="flex items-center justify-between">
                    <h2 className="card-title">Document History</h2>
                    <button
                        onClick={loadHistory}
                        className="btn btn-secondary h-9 px-4"
                        disabled={loading}
                    >
                        <Clock className="h-4 w-4" />
                        Refresh
                    </button>
                </div>
                <p className="text-gray-500 text-sm mt-1">
                    {documents.length} document{documents.length !== 1 ? 's' : ''} processed
                </p>
            </div>

            <div className="space-y-1">
                {documents.map((doc) => (
                    <div
                        key={doc.id}
                        className="border border-gray-200 rounded-lg p-2.5 hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => onViewDocument && onViewDocument(doc.id)}
                    >
                        <div className="flex items-center justify-between">
                            {/* File Info Group - Left Side */}
                            <div className="flex items-center gap-6 flex-1 min-w-0">
                                <FileText className="h-6 w-6 text-blue-500 flex-shrink-0" />

                                {/* Filename and Metadata Group */}
                                <div className="flex items-center gap-6 min-w-0">
                                    <h3 className="font-semibold text-gray-900 truncate min-w-0 flex-1">
                                        {doc.filename}
                                    </h3>

                                    <div className="flex items-center gap-6 text-sm text-gray-500 flex-shrink-0">
                                        <span className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            {formatDate(doc.upload_timestamp)}
                                        </span>
                                        <span>{formatFileSize(doc.file_size)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Area - Right Aligned */}
                            <div className="flex items-center gap-4 flex-shrink-0 ml-6">
                                <div className="flex items-center justify-center h-6">
                                    {getStatusIcon(doc.ai_success)}
                                </div>

                                <div className="text-right text-sm flex flex-col justify-center">
                                    <div className="flex items-center gap-1 text-gray-600">
                                        <span>{doc.ai_success ? 'AI Summary' : 'Word Analysis'}</span>
                                    </div>
                                    {doc.fallback_words_count > 0 && (
                                        <span className="text-gray-500">
                                            {doc.fallback_words_count} key words
                                        </span>
                                    )}
                                </div>

                                <button
                                    className="btn btn-primary flex items-center justify-center h-8 px-3"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onViewDocument && onViewDocument(doc.id);
                                    }}
                                >
                                    <Eye className="h-4 w-4" />
                                    View
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DocumentHistory;
