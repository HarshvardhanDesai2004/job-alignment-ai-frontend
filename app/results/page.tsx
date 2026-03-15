"use client";

import { useState, useEffect } from "react";
import { analyzeResume } from "@/services/analysisService";
import { getResumes } from "@/services/resumeService";
import { getJobDescriptions } from "@/services/jobService";
import DashboardLayout from "@/components/layout/DashboardLayout";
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
  ChevronDown,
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

export default function ResultsPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Replace with actual API calls when backend is ready
        const [resumeData, jobData] = await Promise.all([
  getResumes(),
  getJobDescriptions(),
]);

setResumes(
  Array.isArray(resumeData)
    ? resumeData
    : resumeData.resumes?.map((r: any) => ({
        id: r._id,
        name: r.originalFileName,
      })) || []
);

setJobs(
  Array.isArray(jobData)
    ? jobData
    : jobData.jobs?.map((j: any) => ({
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

  const handleAnalyze = async () => {
    if (!selectedResume || !selectedJob) {
      setError("Please select both a resume and job description");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await analyzeResume({ resumeId: selectedResume, jdId: selectedJob });
      setResult(data.analysis);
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

  const scoreCards = result ? [
    { title: "Skill Match", score: result.hybridSkillScore, icon: Code },
    { title: "Experience", score: result.experienceScore, icon: Briefcase },
    { title: "Projects", score: result.projectRelevanceScore, icon: Target },
    { title: "Title Match", score: result.titleSimilarityScore, icon: Award },
    { title: "Education", score: result.educationScore, icon: GraduationCap },
    { title: "Resume Quality", score: result.resumeQualityScore, icon: FileText },
  ] : [];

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
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Resume Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Compare your resume against job requirements
          </p>
        </div>

        {/* Selection Card */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Select Documents
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Resume Select */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Select Resume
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
                Select Job Description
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
            onClick={handleAnalyze}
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
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-muted"
                  />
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
                <span className={`absolute text-5xl font-bold ${getScoreColor(result.finalScore)}`}>
                  {result.finalScore}%
                </span>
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
                    <span className={`text-xl font-bold ${getScoreColor(card.score)}`}>
                      {card.score}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${getScoreBg(card.score)}`}
                      style={{ width: `${card.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Comparison */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Matched Skills */}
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

              {/* Missing Skills */}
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
    </DashboardLayout>
  );
}
