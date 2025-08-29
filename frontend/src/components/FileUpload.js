import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { documentService } from '../services/api';

const FileUpload = ({ onUploadSuccess, onUploadError }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    }, []);

    const handleFileSelect = (file) => {
        // Validate file type
        if (!file.type.includes('pdf')) {
            setUploadStatus({
                type: 'error',
                message: 'Please select a PDF file only.'
            });
            return;
        }

        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            setUploadStatus({
                type: 'error',
                message: 'File size must be less than 10MB.'
            });
            return;
        }

        setSelectedFile(file);
        setUploadStatus({
            type: 'info',
            message: `Selected: ${file.name}`
        });
    };

    const handleFileInputChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setUploadStatus({
                type: 'error',
                message: 'Please select a file first.'
            });
            return;
        }

        setIsUploading(true);
        setUploadStatus({
            type: 'info',
            message: 'Uploading and analyzing document...'
        });

        try {
            const result = await documentService.uploadResume(selectedFile);

            setUploadStatus({
                type: 'success',
                message: 'Document uploaded and analyzed successfully!'
            });

            // Reset form
            setSelectedFile(null);
            if (onUploadSuccess) {
                onUploadSuccess(result);
            }

        } catch (error) {
            console.error('Upload error:', error);

            let errorMessage = 'Upload failed. Please try again.';
            if (error.response?.data?.detail) {
                errorMessage = error.response.data.detail;
            } else if (error.message) {
                errorMessage = error.message;
            }

            setUploadStatus({
                type: 'error',
                message: errorMessage
            });

            if (onUploadError) {
                onUploadError(error);
            }
        } finally {
            setIsUploading(false);
        }
    };

    const resetForm = () => {
        setSelectedFile(null);
        setUploadStatus(null);
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2 className="card-title">Upload PDF Document</h2>
                <p className="text-gray-500 text-sm">
                    Drag and drop a PDF file or click to browse. Maximum size: 10MB
                </p>
            </div>

            {/* File Upload Area */}
            <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${isDragOver
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />

                {!selectedFile ? (
                    <>
                        <p className="text-lg font-semibold text-gray-700 mb-2">
                            Drop your PDF here
                        </p>
                        <p className="text-gray-500 mb-4">
                            or click to browse files
                        </p>
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileInputChange}
                            className="hidden"
                            id="file-input"
                        />
                        <label htmlFor="file-input" className="btn btn-primary cursor-pointer h-9 px-4">
                            Choose File
                        </label>
                    </>
                ) : (
                    <div className="flex items-center justify-center gap-3">
                        <FileText className="h-8 w-8 text-blue-500" />
                        <div className="text-left">
                            <p className="font-semibold text-gray-700">{selectedFile.name}</p>
                            <p className="text-sm text-gray-500">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Status Messages */}
            {uploadStatus && (
                <div className={`alert alert-${uploadStatus.type === 'error' ? 'error' : uploadStatus.type === 'success' ? 'success' : 'info'}`}>
                    <div className="flex items-center gap-2">
                        {uploadStatus.type === 'error' && <AlertCircle className="h-5 w-5" />}
                        {uploadStatus.type === 'success' && <CheckCircle className="h-5 w-5" />}
                        <span>{uploadStatus.message}</span>
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end pt-3">
                {selectedFile && (
                    <button
                        onClick={resetForm}
                        className="btn btn-secondary h-9 px-4"
                        disabled={isUploading}
                    >
                        Reset
                    </button>
                )}

                <button
                    onClick={handleUpload}
                    className="btn btn-primary h-9 px-4"
                    disabled={!selectedFile || isUploading}
                >
                    {isUploading ? (
                        <>
                            <div className="loading"></div>
                            Processing...
                        </>
                    ) : (
                        'Upload & Analyze'
                    )}
                </button>
            </div>
        </div>
    );
};

export default FileUpload;

