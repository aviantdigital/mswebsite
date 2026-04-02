import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { X, Upload, FileText, Image as ImageIcon, AlertCircle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useFileUpload } from '@/lib/hooks/use-file-upload';

type FileUploadProps = {
  onUploadComplete?: (files: Array<{path: string, url: string, name: string, size: number, type: string}>) => void;
  maxFiles?: number;
  className?: string;
};

export function FileUpload({ onUploadComplete, maxFiles = 5, className = '' }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const { 
    isUploading, 
    progress, 
    error, 
    uploadedFiles, 
    uploadFiles, 
    removeUploadedFile 
  } = useFileUpload();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      try {
        // Check if adding these files would exceed the max files limit
        if (uploadedFiles.length + e.target.files.length > maxFiles) {
          throw new Error(`You can only upload a maximum of ${maxFiles} files.`);
        }
        
        const result = await uploadFiles(e.target.files);
        if (result && onUploadComplete) {
          onUploadComplete(result);
        }
      } catch (error) {
        console.error('Upload error:', error);
      } finally {
        // Reset the file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      try {
        // Check if adding these files would exceed the max files limit
        if (uploadedFiles.length + e.dataTransfer.files.length > maxFiles) {
          throw new Error(`You can only upload a maximum of ${maxFiles} files.`);
        }
        
        const result = await uploadFiles(e.dataTransfer.files);
        if (result && onUploadComplete) {
          onUploadComplete(result);
        }
      } catch (error) {
        console.error('Upload error:', error);
      }
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) {
      return <ImageIcon className="w-4 h-4 text-blue-500" />;
    } else if (type === 'application/pdf') {
      return <FileText className="w-4 h-4 text-red-500" />;
    } else {
      return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div
        className={`border-2 border-dashed rounded-lg p-4 text-center ${
          dragActive ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-700'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png,.gif,.webp"
          className="hidden"
          disabled={isUploading || uploadedFiles.length >= maxFiles}
        />
        
        <div className="flex flex-col items-center justify-center py-4">
          <Upload className="w-8 h-8 mb-2 text-primary" />
          <p className="text-sm font-medium mb-1">
            Drag and drop files here, or click to select
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            PDF, JPG, PNG, GIF, WEBP (max 10MB per file)
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading || uploadedFiles.length >= maxFiles}
          >
            Select Files
          </Button>
          {uploadedFiles.length >= maxFiles && (
            <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
              Maximum number of files reached ({maxFiles})
            </p>
          )}
        </div>
      </div>

      {isUploading && (
        <div className="space-y-2">
          <div className="flex items-center">
            <Loader2 className="w-4 h-4 mr-2 animate-spin text-primary" />
            <span className="text-sm">Uploading...</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
          <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
          <AlertDescription className="text-red-700 dark:text-red-300 text-sm">
            {error}
          </AlertDescription>
        </Alert>
      )}

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Uploaded Files:</p>
          <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800/50 rounded border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center space-x-2 overflow-hidden">
                  {getFileIcon(file.type)}
                  <div className="truncate">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                    {file.url ? (
                      <p className="text-xs text-green-600 dark:text-green-400">Ready for submission</p>
                    ) : (
                      <p className="text-xs text-amber-600 dark:text-amber-400">Upload in progress...</p>
                    )}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                  onClick={() => removeUploadedFile(index)}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 