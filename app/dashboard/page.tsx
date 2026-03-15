"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import api from "@/services/api";

import {
  Upload,
  FileText,
  BarChart3,
  Sparkles,
  FileCheck,
  Target,
  ArrowRight,
  FileSignature,
  Rocket,
  TrendingUp
} from "lucide-react";

interface Activity {
  type: string;
  title: string;
  date: string;
}

interface Stats {
  resumesUploaded: number;
  jobDescriptions: number;
  analysisCompleted: number;
  aiSuggestionsGenerated: number;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activity, setActivity] = useState<Activity[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const response = await api.get("/api/stats");
        const activityRes = await api.get("/api/dashboard/activity");
        setStats(response.data);
        setActivity(activityRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Resumes Uploaded",
      value: stats?.resumesUploaded ?? 0,
      icon: FileCheck,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-500/10",
    },
    {
      title: "Job Descriptions",
      value: stats?.jobDescriptions ?? 0,
      icon: FileText,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
    },
    {
      title: "Analyses Completed",
      value: stats?.analysisCompleted ?? 0,
      icon: Target,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-50 dark:bg-amber-500/10",
    },
    {
      title: "AI Suggestions",
      value: stats?.aiSuggestionsGenerated ?? 0,
      icon: Sparkles,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-500/10",
    },
  ];

  const quickLinks = [
    {
      title: "Upload Resume",
      icon: Upload,
      path: "/upload",
      color: "bg-primary hover:bg-primary/90",
    },
    {
      title: "Add Job Description",
      icon: FileText,
      path: "/job-description",
      color: "bg-emerald-600 hover:bg-emerald-700",
    },
    {
      title: "Run Analysis",
      icon: BarChart3,
      path: "/results",
      color: "bg-amber-600 hover:bg-amber-700",
    },
    {
      title: "AI Suggestions",
      icon: Sparkles,
      path: "/ai-suggestions",
      color: "bg-purple-600 hover:bg-purple-700",
    },
    {
      title: "My Activities",
      icon: FileText,
      path: "/history",
      color: "bg-slate-600 hover:bg-slate-700",
    },
    {
      title: "Generate Cover Letter",
      icon: FileSignature,
      path: "/cover-letter",
      color: "bg-indigo-600 hover:bg-indigo-700",
    },
  ];

  const filteredLinks = quickLinks.filter((link) =>
    link.title.toLowerCase().includes(searchQuery)
  );

  if (loading) {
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
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Welcome back, <span className="text-primary">{user?.name || "User"}</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              Here&apos;s what&apos;s happening with your resume analyses
            </p>
          </div>
          <button
            onClick={() => router.push("/start-journey?step=1")}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-200 cursor-pointer"
          >
            <Rocket size={28} />
            Start Your Journey
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <div
              key={stat.title}
              className="bg-card border border-border rounded-xl p-3 hover:shadow-md transition-shadow" // slightly smaller
            >
              <div className="flex items-center justify-between">
                <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <TrendingUp className="w-3 h-3 text-emerald-500" />
              </div>
              <div className="mt-2">
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLinks.map((link) => (
              <button
                key={link.title}
                onClick={() => router.push(link.path)}
                className="group bg-card border border-border rounded-xl p-6 text-left hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"              >
                <div className={`w-14 h-14 rounded-lg ${link.color} flex items-center justify-center mb-4`}>
                  <link.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base">
                  {link.title}
                </h3>
              </button>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
