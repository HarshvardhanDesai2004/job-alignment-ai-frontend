"use client";

import { useState } from "react";
import { createJobDescription } from "@/services/jobService";
import {
  FileText,
  Clipboard,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Briefcase,
} from "lucide-react";

interface JobResponse {
  extractedSkills?: string[];
  requiredTitle?: string;
  requiredExperience?: string;
  requiredEducation?: string;
  message?: string;
}

interface JourneyJobDescriptionProps {
  onAnalysisComplete?: () => void; // Callback to notify parent when analysis is done
}

export default function JourneyJobDescription({ onAnalysisComplete }: JourneyJobDescriptionProps) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<JobResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasCompletedAnalysis, setHasCompletedAnalysis] = useState(false);
  const [jobTitle, setJobTitle] = useState("");

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError("Please enter a job description");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await createJobDescription({ text });
      setResponse(data);

      // Only set completed after successful response
      setHasCompletedAnalysis(true);

      // Notify parent that analysis is complete
      if (onAnalysisComplete) {
        onAnalysisComplete();
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to process job description";
      setError(errorMessage);
      setHasCompletedAnalysis(false);
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
      setError(null);
    } catch {
      setError("Failed to read from clipboard. Please paste manually.");
    }
  };

  const handleClear = () => {
    setText("");
    setResponse(null);
    setError(null);
    setHasCompletedAnalysis(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-foreground">Step 2: Job Description</h2>
        <p className="text-muted-foreground mt-1">
          Paste a job description to extract skills and requirements
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <label className="font-medium text-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Job Description
              </label>
              <button
                onClick={handlePaste}
                className="text-sm text-primary hover:text-primary/80 flex items-center gap-1.5 transition-colors"
              >
                <Clipboard size={14} />
                Paste from clipboard
              </button>
            </div>


             <div className="mb-4">
  <label className="font-medium text-foreground flex items-center gap-2">
    Job Title
  </label>
  <input
    type="text"
    placeholder="Enter the job title... e.g. Senior Frontend Developer"
    value={jobTitle}
    onChange={(e) => {
      setJobTitle(e.target.value);
      setError(null);
    }}
    className="w-full p-3 text-sm bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
  />
</div>
            

            <textarea
              placeholder="Paste the job description here..."
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setError(null);
                setHasCompletedAnalysis(false); // reset if text changes
              }}
              className="w-full h-64 p-4 text-sm bg-muted/50 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />

            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-muted-foreground">{text.length} characters</span>
              <div className="flex gap-2">
                <button
                  onClick={handleClear}
                  disabled={!text}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !text.trim()}
                  className={`px-6 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-all
                    ${loading || !text.trim()
                      ? "bg-muted text-muted-foreground cursor-not-allowed"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Analyze
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
          </div>
        </div>

        
          {/* Results Section */}
          <div className="lg:col-span-2 space-y-4">
            {response && response.extractedSkills && response.extractedSkills.length > 0 ? (
              <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                {/* Success Header */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Skills Extracted</p>
                    <p className="text-sm text-muted-foreground">
                      Job description processed successfully
                    </p>
                  </div>
                </div>

                {/* Only Extracted Skills */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    Extracted Skills ({response.extractedSkills.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {response.extractedSkills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                    <FileText className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">No skills extracted yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Paste a job description and click Upload
                  </p>
                </div>
              </div>
            )}

            {/* Tips */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-3">Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  Include the full job description for best results
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  Skills will be automatically extracted
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  Use the results to improve your resume match score
                </li>
              </ul>
            </div>
          </div>
      </div>
    </div>
  );
}