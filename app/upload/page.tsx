"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { uploadResume } from "@/services/resumeService";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
  File,
} from "lucide-react";

interface UploadResponse {
  skills?: string[];
  message?: string;
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
      setResponse(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    multiple: false,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const data = await uploadResume(file);
      setResponse(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Upload failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setResponse(null);
    setError(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Upload Resume</h1>
          <p className="text-muted-foreground mt-1">
            Upload your resume in PDF or DOCX format for analysis
          </p>
        </div>

        {/* Upload Area */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
              ${isDragActive 
                ? "border-primary bg-primary/5" 
                : "border-border hover:border-primary/50 hover:bg-muted/50"
              }
              ${file ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10" : ""}
            `}
          >
            <input {...getInputProps()} />
            
            {!file ? (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                {isDragActive ? (
                  <p className="text-primary font-medium text-lg">Drop the file here...</p>
                ) : (
                  <>
                    <div>
                      <p className="text-foreground font-medium text-lg">
                        Drag & drop your resume here
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        or click to browse from your computer
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Supports PDF and DOCX (max 5MB)
                    </p>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile();
                  }}
                  className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className={`
              w-full mt-6 py-3 px-4 rounded-lg font-medium transition-all
              flex items-center justify-center gap-2
              ${loading || !file
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
              }
            `}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={18} />
                Upload Resume
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive">Upload Failed</p>
                <p className="text-sm text-destructive/80 mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Success Response */}
          {response && (
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-lg flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-emerald-700 dark:text-emerald-300">
                    Resume uploaded successfully!
                  </p>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-0.5">
                    Your resume has been processed and is ready for analysis
                  </p>
                </div>
              </div>

              {response.skills && response.skills.length > 0 && (
                <div className="bg-muted/50 rounded-lg p-5">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <File className="w-4 h-4" />
                    Extracted Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {response.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-card border border-border rounded-full text-sm text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className="mt-6 bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-4">Tips for better results</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              Use a clean, ATS-friendly resume format
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              Include relevant keywords from your target job description
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              Ensure your contact information is up to date
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              Highlight quantifiable achievements where possible
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
