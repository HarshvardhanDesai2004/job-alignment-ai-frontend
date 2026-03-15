"use client";

import { useState, useEffect } from "react";
import { analyzeResume } from "@/services/analysisService";
import { getResumes } from "@/services/resumeService";
import { getJobDescriptions } from "@/services/jobService";
import {
  BarChart3,
  Target,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  FileText,
  AlertCircle,
} from "lucide-react";

interface Resume {
  id: string;
  name: string;
}

interface Job {
  id: string;
  title: string;
}

interface AnalysisResult {
  finalScore: number;
  hybridSkillScore: number;
  experienceScore: number;
  projectRelevanceScore: number;
  titleSimilarityScore: number;
  educationScore: number;
  resumeQualityScore: number;
  matchedSkills: string[];
  missingSkills: string[];
}

interface JourneyAnalysisProps {
  onAnalysisComplete?: () => void; // callback when analysis is finished
}

export default function JourneyAnalysisResults({ onAnalysisComplete }: JourneyAnalysisProps) {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  // Fetch resumes and job descriptions
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumeData, jobData] = await Promise.all([getResumes(), getJobDescriptions()]);

        const resumesList = Array.isArray(resumeData)
          ? resumeData
          : resumeData.resumes?.map((r: any) => ({ id: r._id, name: r.originalFileName })) || [];

        const jobsList = Array.isArray(jobData)
          ? jobData
          : jobData.jobs?.map((j: any) => ({ id: j._id, title: j.jobTitle })) || [];

        setResumes(resumesList);
        setJobs(jobsList);

        if (resumesList.length > 0) setSelectedResume(resumesList[0].id);
        if (jobsList.length > 0) setSelectedJob(jobsList[0].id);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, []);

  const handleAnalyze = async () => {
    if (!selectedResume || !selectedJob) {
      setError("No resume or job description available for analysis.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await analyzeResume({ resumeId: selectedResume, jdId: selectedJob });
      setResult(data.analysis);

      if (onAnalysisComplete) onAnalysisComplete(); // notify parent that analysis is complete
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Analysis failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 60) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 60) return "bg-amber-500";
    return "bg-red-500";
  };

  const scoreCards = result
    ? [
        { title: "Skill Match", score: result.hybridSkillScore, icon: Code },
        { title: "Experience", score: result.experienceScore, icon: Briefcase },
        { title: "Projects", score: result.projectRelevanceScore, icon: Target },
        { title: "Title Match", score: result.titleSimilarityScore, icon: Award },
        { title: "Education", score: result.educationScore, icon: GraduationCap },
        { title: "Resume Quality", score: result.resumeQualityScore, icon: FileText },
      ]
    : [];

  if (loadingData) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground">Step 3: Resume Analysis</h2>
        <p className="text-muted-foreground mt-1">Compare your resume against job requirements</p>
      </div>

      {/* Selected Documents */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          Selected Documents
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Resume</label>
            <input
              type="text"
              value={resumes[0]?.name || ""}
              disabled
              className="w-full p-3 bg-muted/50 border border-border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Job Description</label>
            <input
              type="text"
              value={jobs[0]?.title || ""}
              disabled
              className="w-full p-3 bg-muted/50 border border-border rounded-lg"
            />
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !selectedResume || !selectedJob}
          className={`mt-6 w-full sm:w-auto px-8 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all
            ${loading || !selectedResume || !selectedJob
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <TrendingUp size={18} />
              Run Analysis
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

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Main Score */}
          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <h2 className="text-lg font-semibold text-muted-foreground mb-2">ATS Match Score</h2>
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="none" className="text-muted" />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * result.finalScore) / 100}
                  strokeLinecap="round"
                  className={getScoreColor(result.finalScore)}
                />
              </svg>
              <span className={`absolute text-5xl font-bold ${getScoreColor(result.finalScore)}`}> {Math.round(result.finalScore)}%</span>
            </div>
            <p className="text-muted-foreground mt-4">
              {result.finalScore >= 80
                ? "Excellent match! Your resume aligns well with this position."
                : result.finalScore >= 60
                ? "Good match. Consider improving a few areas for better results."
                : "Needs improvement. Review the missing skills and suggestions below."}
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {scoreCards.map((card) => (
              <div key={card.title} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <card.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-foreground">{card.title}</span>
                  </div>
                  <span className={`text-xl font-bold ${getScoreColor(card.score)}`}>{card.score}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${getScoreBg(card.score)}`} style={{ width: `${card.score}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Skills Comparison */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Matched Skills ({result.matchedSkills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/20 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-500" />
                Missing Skills ({result.missingSkills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-500/20 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}