"use client";

import { useState, useEffect } from "react";
import { generateAISuggestions } from "@/services/aiService";
import { getResumes } from "@/services/resumeService";
import { getJobDescriptions } from "@/services/jobService";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Sparkles,
  Lightbulb,
  Target,
  Briefcase,
  Code,
  Award,
  MessageSquare,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

interface Resume {
  id: string;
  name: string;
}

interface Job {
  id: string;
  title: string;
}

interface SuggestionsData {
  skillsToAdd?: string[];
  experienceImprovements?: string[];
  keywordsToInclude?: string[];
  formattingSuggestions?: string[];
  summaryRewrite?: string[];
  achievementSuggestions?: string[];
}

export default function AISuggestionsPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [suggestions, setSuggestions] = useState<SuggestionsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumeData, jobData] = await Promise.all([
  getResumes(),
  getJobDescriptions(),
]);

setResumes(
  resumeData?.resumes?.map((r: any) => ({
    id: r._id,
    name: r.originalFileName,
  })) || []
);

setJobs(
  jobData?.jobs?.map((j: any) => ({
    id: j._id,
    title: j.jobTitle,
  })) || []
);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, []);

  const handleGenerate = async () => {
    if (!selectedResume || !selectedJob) {
      setError("Please select both a resume and job description");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await generateAISuggestions({ resumeId: selectedResume, jdId: selectedJob });
      setSuggestions(data.suggestions);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "AI generation failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const suggestionCategories = [
    {
      key: "skillsToAdd",
      title: "Skills to Add",
      icon: Code,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-500/10",
      borderColor: "border-blue-200 dark:border-blue-500/20",
    },
    {
      key: "experienceImprovements",
      title: "Experience Improvements",
      icon: Briefcase,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
      borderColor: "border-emerald-200 dark:border-emerald-500/20",
    },
    {
      key: "keywordsToInclude",
      title: "Keywords to Include",
      icon: Target,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-50 dark:bg-amber-500/10",
      borderColor: "border-amber-200 dark:border-amber-500/20",
    },
    {
      key: "formattingSuggestions",
      title: "Formatting Tips",
      icon: MessageSquare,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-500/10",
      borderColor: "border-purple-200 dark:border-purple-500/20",
    },
    {
      key: "summaryRewrite",
      title: "Summary Suggestions",
      icon: Lightbulb,
      color: "text-pink-600 dark:text-pink-400",
      bgColor: "bg-pink-50 dark:bg-pink-500/10",
      borderColor: "border-pink-200 dark:border-pink-500/20",
    },
    {
      key: "achievementSuggestions",
      title: "Achievement Ideas",
      icon: Award,
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-50 dark:bg-cyan-500/10",
      borderColor: "border-cyan-200 dark:border-cyan-500/20",
    },
  ];

  if (loadingData) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            AI Resume Suggestions
          </h1>
          <p className="text-muted-foreground mt-1">
            Get AI-powered recommendations to improve your resume
          </p>
        </div>

        {/* Selection Card */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-semibold text-foreground mb-4">Select Documents</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Resume Select */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Resume
              </label>
              <div className="relative">
                <select
                  value={selectedResume}
                  onChange={(e) => setSelectedResume(e.target.value)}
                  className="w-full p-3 pr-10 bg-muted/50 border border-border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                >
                  <option value="">Choose a resume...</option>
                  {resumes.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Job Select */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Job Description
              </label>
              <div className="relative">
                <select
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="w-full p-3 pr-10 bg-muted/50 border border-border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                >
                  <option value="">Choose a job description...</option>
                  {jobs.map((j) => (
                    <option key={j.id} value={j.id}>{j.title}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !selectedResume || !selectedJob}
            className={`
              mt-6 w-full sm:w-auto px-8 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all
              ${loading || !selectedResume || !selectedJob
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
              }
            `}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate AI Suggestions
              </>
            )}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Analyzing your resume...</h3>
            <p className="text-muted-foreground text-sm">
              Our AI is reviewing your resume and generating personalized suggestions
            </p>
          </div>
        )}

        {/* Suggestions Grid */}
        {suggestions && !loading && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">Suggestions generated successfully</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {suggestionCategories.map((category) => {
                const items = suggestions[category.key as keyof SuggestionsData];
                if (!items || items.length === 0) return null;

                return (
                  <div
                    key={category.key}
                    className={`bg-card border ${category.borderColor} rounded-xl p-6`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 ${category.bgColor} rounded-lg flex items-center justify-center`}>
                        <category.icon className={`w-5 h-5 ${category.color}`} />
                      </div>
                      <h3 className="font-semibold text-foreground">{category.title}</h3>
                    </div>
                    <ul className="space-y-3">
                      {items.map((item: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <ArrowRight className={`w-4 h-4 ${category.color} flex-shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!suggestions && !loading && (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">No suggestions yet</h3>
            <p className="text-muted-foreground text-sm">
              Select a resume and job description, then click Generate to get AI-powered suggestions
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
