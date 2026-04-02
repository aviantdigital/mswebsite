import { useState, useCallback } from 'react';
import { uploadFile } from '../supabase';

type UploadedFile = {
  path: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

type FileUploadState = {
  isUploading: boolean;
  progress: number;
  error: string | null;
  uploadedFiles: UploadedFile[];
};

export function useFileUpload() {
  const [state, setState] = useState<FileUploadState>({
    isUploading: false,
    progress: 0,
    error: null,
    uploadedFiles: [],
  });

  const uploadFiles = useCallback(async (files: FileList | File[], path: string = 'contact-uploads') => {
    if (!files.length) return;
    
    setState(prev => ({ ...prev, isUploading: true, error: null }));
    
    try {
      const fileArray = Array.from(files);
      const totalFiles = fileArray.length;
      const uploadedFiles: UploadedFile[] = [];
      
      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        
        // Update progress
        setState(prev => ({ 
          ...prev, 
          progress: Math.round(((i) / totalFiles) * 100) 
        }));
        
        // Check file type and size
        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        const maxSize = 10 * 1024 * 1024; // 10MB
        
        if (!allowedTypes.includes(file.type)) {
          throw new Error(`File type not allowed: ${file.type}. Please upload PDF or image files only.`);
        }
        
        if (file.size > maxSize) {
          throw new Error(`File too large: ${file.name}. Maximum size is 10MB.`);
        }
        
        // Upload file
        const result = await uploadFile(file, path);
        
        uploadedFiles.push({
          path: result.path,
          url: result.url,
          name: file.name,
          size: file.size,
          type: file.type
        });
      }
      
      // Update state with uploaded files
      setState(prev => ({ 
        ...prev, 
        isUploading: false, 
        progress: 100,
        uploadedFiles: [...prev.uploadedFiles, ...uploadedFiles]
      }));
      
      return uploadedFiles;
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        isUploading: false, 
        error: error instanceof Error ? error.message : 'An error occurred during upload'
      }));
      
      throw error;
    }
  }, []);
  
  const clearUploadedFiles = useCallback(() => {
    setState(prev => ({ ...prev, uploadedFiles: [] }));
  }, []);
  
  const removeUploadedFile = useCallback((index: number) => {
    setState(prev => ({
      ...prev,
      uploadedFiles: prev.uploadedFiles.filter((_, i) => i !== index)
    }));
  }, []);

  return {
    ...state,
    uploadFiles,
    clearUploadedFiles,
    removeUploadedFile
  };
} 