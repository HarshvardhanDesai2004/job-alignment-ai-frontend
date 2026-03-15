"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAnalysisHistory } from "@/services/historyService";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  History,
  FileText,
  Calendar,
  TrendingUp,
  ChevronRight,
  Search,
  Filter,
  RefreshCw,
} from "lucide-react";

interface HistoryItem {
  _id: string;
  resumeId?: {
    originalFileName?: string;
  };
  jdId?: {
    jobTitle?: string;
    company?: string;
  };
  finalScore: number;
  createdAt: string;
}

export default function HistoryPage() {
  const [data, setData] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await getAnalysisHistory();
      setData(res || []);
    } catch (err) {
      console.error(err);
      // Mock data for demonstration
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const filteredData = data.filter((item) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.jdId?.jobTitle?.toLowerCase().includes(searchLower) ||
      item.jdId?.company?.toLowerCase().includes(searchLower) ||
      item.resumeId?.originalFileName?.toLowerCase().includes(searchLower)
    );
  });

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 60) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20";
    if (score >= 60) return "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20";
    return "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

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
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
              <History className="w-8 h-8 text-primary" />
              Analysis History
            </h1>
            <p className="text-muted-foreground mt-1">
              View your past resume analyses and scores
            </p>
          </div>
          <button
            onClick={fetchHistory}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by job title, company, or resume..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors">
            <Filter size={16} />
            Filter
          </button>
        </div>

        {/* Stats Summary */}
        {data.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{data.length}</p>
              <p className="text-sm text-muted-foreground">Total Analyses</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {Math.round(data.reduce((acc, item) => acc + item.finalScore, 0) / data.length)}%
              </p>
              <p className="text-sm text-muted-foreground">Average Score</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                {Math.max(...data.map((item) => item.finalScore))}%
              </p>
              <p className="text-sm text-muted-foreground">Highest Score</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                {data.filter((item) => item.finalScore >= 80).length}
              </p>
              <p className="text-sm text-muted-foreground">High Matches</p>
            </div>
          </div>
        )}

        {/* History List */}
        {filteredData.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              {searchQuery ? "No results found" : "No analysis history"}
            </h3>
            <p className="text-muted-foreground text-sm">
              {searchQuery
                ? "Try adjusting your search query"
                : "Run your first analysis to see it here"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredData.map((item) => (
              <button
                key={item._id}
                onClick={() => router.push(`/results/${item._id}`)}
                className="w-full bg-card border border-border rounded-xl p-5 text-left hover:border-primary/50 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-4">
                  {/* Score Badge */}
                  <div className={`w-16 h-16 rounded-xl border flex flex-col items-center justify-center flex-shrink-0 ${getScoreBg(item.finalScore)}`}>
                    <span className={`text-xl font-bold ${getScoreColor(item.finalScore)}`}>
                      {item.finalScore}%
                    </span>
                    <TrendingUp className={`w-4 h-4 ${getScoreColor(item.finalScore)}`} />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                      {item.jdId?.jobTitle || "Unknown Position"}
                    </h3>
                    {item.jdId?.company && (
                      <p className="text-sm text-muted-foreground">{item.jdId.company}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        {item.resumeId?.originalFileName || "Resume"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
