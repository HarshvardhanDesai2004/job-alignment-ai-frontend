"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { getAnalysisById } from "@/services/analysisService";
import {
  CheckCircle2,
  XCircle,
  Briefcase,
  FileText,
  Calendar,
  ChevronRight,
  Target,
  BarChart3
} from "lucide-react";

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
  createdAt: string;
  resumeId?: {
    originalFileName?: string;
  };
  jdId?: {
    jobTitle?: string;
    company?: string;
  };
}

export default function ResultDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const data = await getAnalysisById(id);
        setResult(data.analysis);
      } catch (err) {
        console.error("Failed to fetch analysis:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAnalysis();
  }, [id]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col justify-center items-center h-[60vh] space-y-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground animate-pulse">Generating Insights...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!result) {
    return (
      <DashboardLayout>
        <div className="text-center p-20 bg-card rounded-xl border border-dashed">
          <p className="text-muted-foreground">Analysis details could not be found.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 pb-12">
        
        {/* Breadcrumb / Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
              <span>Analysis Report</span>
              <ChevronRight size={14} />
              <span className="text-muted-foreground font-normal">Details</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              {result.jdId?.jobTitle || "Job Position"}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
              {result.jdId?.company && (
                <div className="flex items-center gap-1.5 text-lg text-muted-foreground">
                  <Briefcase size={18} className="text-primary/70" />
                  {result.jdId.company}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-1 text-sm text-muted-foreground bg-secondary/30 p-3 rounded-lg border border-border">
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground">{result.resumeId?.originalFileName || "Resume"}</span>
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {formatDate(result.createdAt)}
            </span>
          </div>
        </div>

        {/* Top Section: Score and Summary */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-card border border-border rounded-2xl p-8 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
            {/* Subtle Progress Background */}
            <div 
              className="absolute bottom-0 left-0 w-full bg-primary/5 transition-all duration-1000" 
              style={{ height: `${result.finalScore}%` }}
            />
            
            <Target className="w-6 h-6 text-primary mb-4 relative z-10" />
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1 relative z-10">
              Overall Match
            </p>
            <div className="relative z-10 text-center">
              <span className="text-7xl font-black text-primary drop-shadow-sm">
                {result.finalScore}
              </span>
              <span className="text-2xl font-bold text-primary/60">%</span>
            </div>
            <div className="w-full mt-6 bg-secondary h-2 rounded-full overflow-hidden relative z-10">
              <div 
                className="h-full bg-primary transition-all duration-1000" 
                style={{ width: `${result.finalScore}%` }}
              />
            </div>
          </div>

          {/* Detailed Score Breakdown */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Performance Metrics
            </h3>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {[
                { label: "Skill Match", value: result.hybridSkillScore },
                { label: "Experience", value: result.experienceScore },
                { label: "Project Relevance", value: result.projectRelevanceScore },
                { label: "Title Similarity", value: result.titleSimilarityScore },
                { label: "Education", value: result.educationScore },
                { label: "Resume Quality", value: result.resumeQualityScore },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground font-medium">{item.label}</span>
                    <span className="font-bold text-foreground">{item.value}%</span>
                  </div>
                  <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary/80" 
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Matched Skills */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-emerald-200/50 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2 text-emerald-600">
                <CheckCircle2 size={20} />
                Matched Skills
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                {result.matchedSkills.length} Found
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {result.matchedSkills.length > 0 ? (
                result.matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-sm font-medium hover:bg-emerald-100 transition-colors"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No matching skills identified.</p>
              )}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-red-200/50 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2 text-red-600">
                <XCircle size={20} />
                Skill Gaps
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                {result.missingSkills.length} Missing
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {result.missingSkills.length > 0 ? (
                result.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 bg-red-50 text-red-700 border border-red-100 rounded-full text-sm font-medium hover:bg-red-100 transition-colors"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">Your resume covers all required skills!</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}