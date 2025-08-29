import React, { useState, useEffect } from 'react';
import { Brain, BarChart3, FileText, Calendar, Download, AlertCircle, Clock } from 'lucide-react';
import { documentService } from '../services/api';

const DocumentInsights = ({ documentId, onClose }) => {
    const [insights, setInsights] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (documentId) {
            loadInsights();
        }
    }, [documentId]);

    const loadInsights = async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await documentService.getInsights(documentId);
            setInsights(result);
        } catch (err) {
            console.error('Failed to load insights:', err);
            setError('Failed to load document insights. Please try again.');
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
                month: 'long',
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

    if (loading) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document Insights</h2>
                </div>
                <div className="text-center p-8">
                    <div className="loading mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading document insights...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document Insights</h2>
                </div>
                <div className="alert alert-error">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        <span>{error}</span>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <button
                            onClick={loadInsights}
                            className="btn btn-primary"
                        >
                            Retry
                        </button>
                        <button
                            onClick={onClose}
                            className="btn btn-secondary"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!insights) {
        return (
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">Document Insights</h2>
                </div>
                <div className="text-center p-8">
                    <p className="text-gray-500">No insights available</p>
                    <button
                        onClick={onClose}
                        className="btn btn-primary mt-3"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-header">
                <div className="flex items-center justify-between">
                    <h2 className="card-title">Document Insights</h2>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={loadInsights}
                            className="btn btn-secondary h-9 px-4"
                            disabled={loading}
                        >
                            <Clock className="h-4 w-4" />
                            Refresh
                        </button>
                        <button
                            onClick={onClose}
                            className="btn btn-secondary h-9 px-4"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>

            {/* Document Information */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 mb-3">
                    <FileText className="h-6 w-6 text-blue-500" />
                    <h3 className="font-semibold text-lg">{insights.filename}</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <span className="text-gray-500">File Size:</span>
                        <p className="font-medium">{formatFileSize(insights.file_size)}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Upload Date:</span>
                        <p className="font-medium">{formatDate(insights.upload_timestamp)}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Analysis Date:</span>
                        <p className="font-medium">{formatDate(insights.analysis_timestamp)}</p>
                    </div>
                    <div>
                        <span className="text-gray-500">Status:</span>
                        <p className="font-medium">
                            {insights.ai_success ? 'AI Analysis' : 'Fallback Analysis'}
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Summary Section */}
            {insights.ai_success && insights.summary && (
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                        <Brain className="h-5 w-5 text-green-500" />
                        <h3 className="font-semibold text-lg text-green-700">AI-Generated Summary</h3>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-gray-800 leading-relaxed">{insights.summary}</p>
                    </div>
                </div>
            )}

            {/* Fallback Analysis Section */}
            {insights.fallback_words && insights.fallback_words.length > 0 && (
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                        <BarChart3 className="h-5 w-5 text-blue-500" />
                        <h3 className="font-semibold text-lg text-blue-700">
                            {insights.ai_success ? 'Key Terms' : 'Word Frequency Analysis'}
                        </h3>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-gray-600 mb-3">
                            {insights.ai_success
                                ? 'Most frequently occurring terms in the document:'
                                : 'Analysis based on word frequency (AI service unavailable):'
                            }
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {insights.fallback_words.map((word, index) => (
                                <span
                                    key={index}
                                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                                >
                                    {word}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* No Analysis Available */}
            {!insights.ai_success && !insights.summary && (!insights.fallback_words || insights.fallback_words.length === 0) && (
                <div className="text-center p-8">
                    <AlertCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg mb-2">No analysis available</p>
                    <p className="text-gray-400 text-sm">
                        This document could not be analyzed. Please try uploading again.
                    </p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end pt-3 border-t border-gray-200">
                <button
                    onClick={loadInsights}
                    className="btn btn-secondary h-9 px-4"
                >
                    Refresh
                </button>
                <button
                    onClick={onClose}
                    className="btn btn-primary h-9 px-4"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default DocumentInsights;

