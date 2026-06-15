"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, X, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

interface FileUploaderProps {
  onUpload: (formData: FormData) => Promise<{ success: boolean; message: string; analysis?: any }>;
  studentId: string;
}

export function FileUploader({ onUpload, studentId }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; analysis?: any } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    setResult(null);
    const selectedFile = acceptedFiles[0];
    
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        setError("Only PDF files are allowed.");
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB.");
        return;
      }
      setFile(selectedFile);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      
      const response = await onUpload(formData);
      setResult(response);
      
      if (!response.success) {
        setError(response.message);
      }
    } catch (err) {
      setError("An unexpected error occurred during upload.");
    } finally {
      setIsUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!file && !result && (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            {...getRootProps()}
            className={`relative flex flex-col items-center justify-center w-full h-64 rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer group ${
              isDragActive 
                ? "border-brand-500 bg-brand-500/10" 
                : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/50"
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center text-center p-6">
              <div className={`p-4 rounded-full mb-4 transition-colors ${isDragActive ? "bg-brand-500/20 text-brand-400" : "bg-zinc-800 text-zinc-400 group-hover:text-zinc-300"}`}>
                <UploadCloud className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">
                {isDragActive ? "Drop your resume here" : "Upload your resume"}
              </h3>
              <p className="text-sm text-zinc-400 max-w-xs">
                Drag and drop your PDF resume here, or click to browse. Max size: 5MB.
              </p>
            </div>
          </motion.div>
        )}

        {file && !result && !isUploading && (
          <motion.div
            key="file-selected"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center w-full h-64 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <div className="flex items-center gap-4 w-full max-w-md mb-6">
              <div className="p-3 bg-brand-500/10 rounded-xl">
                <FileText className="w-8 h-8 text-brand-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{file.name}</p>
                <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button onClick={reset} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {error && (
              <div className="flex items-center gap-2 w-full max-w-md mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              onClick={handleUpload}
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              <UploadCloud className="w-4 h-4" />
              Analyze Resume
            </button>
          </motion.div>
        )}

        {isUploading && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center w-full h-64 rounded-2xl border border-zinc-800 bg-zinc-900/50 ai-shimmer"
          >
            <Loader2 className="w-10 h-10 text-brand-400 animate-spin mb-4" />
            <h3 className="text-lg font-semibold text-white mb-1">Analyzing Resume...</h3>
            <p className="text-sm text-zinc-400">AI is extracting skills and evaluating ATS compatibility.</p>
          </motion.div>
        )}

        {result && result.success && result.analysis && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Analysis Complete</h3>
                  <p className="text-sm text-zinc-400">{file?.name}</p>
                </div>
              </div>
              <button onClick={reset} className="text-sm text-zinc-400 hover:text-white transition-colors">
                Upload New Resume
              </button>
            </div>
            
            {/* Analysis Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> Strengths
                </h4>
                <ul className="space-y-2">
                  {result.analysis.strengths.map((s: string, i: number) => (
                    <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-600 shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" /> Areas for Improvement
                </h4>
                <ul className="space-y-2">
                  {result.analysis.weaknesses.map((w: string, i: number) => (
                    <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-600 shrink-0" /> {w}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-5 md:col-span-2">
                <h4 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-500" /> Missing Keywords for SWE Roles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.analysis.missingKeywords.map((kw: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full text-xs font-medium text-zinc-300">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}