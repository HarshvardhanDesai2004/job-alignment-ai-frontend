"use client";

import Link from "next/link";
import { FileText, Sparkles, Target, TrendingUp, ArrowRight, CheckCircle2, Zap, Shield, BarChart3, Star, ChevronRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">

      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-100 blur-[120px] opacity-60" />
        <div className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] rounded-full bg-violet-100 blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-cyan-100 blur-[100px] opacity-50" />
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between bg-white/90 backdrop-blur-xl border border-slate-200 rounded-2xl px-6 py-3 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-200">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold text-slate-900 tracking-tight">ResumeAI</span>
            </div>

            <nav className="hidden items-center gap-8 md:flex">
              <a href="#features" className="cursor-pointer text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#how-it-works" className="cursor-pointer text-sm text-slate-600 hover:text-slate-900 transition-colors">How it works</a>
              <a href="#stats" className="cursor-pointer text-sm text-slate-600 hover:text-slate-900 transition-colors">Results</a>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <button className="cursor-pointer px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900 transition-all">
                  Log in
                </button>
              </Link>
              <Link href="/register">
                <button className="cursor-pointer px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-indigo-200">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-40 pb-28 sm:pt-48 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">

            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-medium text-indigo-600">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Resume Analysis</span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-slate-900">
              Land your{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                  dream job
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8 Q75 2 150 8 Q225 14 298 8" stroke="url(#uline)" strokeWidth="3" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="uline" x1="0" y1="0" x2="300" y2="0">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="100%" stopColor="#22d3ee"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {" "}with an{" "}
              <span className="bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
                AI-optimized
              </span>{" "}
              resume
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Upload your resume, paste a job description, and get an instant ATS score
              with keyword gaps, skill analysis, and actionable improvements — in seconds.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <button className="cursor-pointer group flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5">
                  Start Free Analysis
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/login">
                <button className="cursor-pointer flex items-center gap-2 px-8 py-4 text-base font-medium text-slate-700 border border-slate-300 rounded-2xl hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400 transition-all">
                  Sign in to Dashboard
                  <ChevronRight className="h-4 w-4" />
                </button>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {["Free to start", "No credit card required", "Results in seconds"].map((text) => (
                <div key={text} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero preview card */}
          <div className="mt-20 mx-auto max-w-3xl">
            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/80">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 rounded-t-3xl" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="flex-shrink-0 w-28 h-28 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-indigo-600">87</span>
                  <span className="text-xs text-slate-500 font-medium">ATS Score</span>
                </div>
                <div className="flex-1 space-y-3">
                  {[
                    { label: "Skill Match", score: 92, color: "from-emerald-400 to-teal-500" },
                    { label: "Experience", score: 85, color: "from-indigo-400 to-blue-500" },
                    { label: "Keyword Coverage", score: 78, color: "from-violet-400 to-purple-500" },
                    { label: "Resume Quality", score: 90, color: "from-amber-400 to-orange-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="text-xs text-slate-500 w-36 flex-shrink-0">{item.label}</span>
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${item.score}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-slate-600 w-8 text-right">{item.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["React", "Node.js", "MongoDB", "REST API", "Docker"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                    ✓ {skill}
                  </span>
                ))}
                {["Kubernetes", "AWS"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium bg-red-50 text-red-600 border border-red-200 rounded-full">
                    ✗ {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" className="py-16 border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: "1,000+", label: "Resumes Analyzed", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50 border-indigo-200" },
              { value: "3x", label: "More Interview Callbacks", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
              { value: "87%", label: "Avg Score Improvement", icon: BarChart3, color: "text-violet-600", bg: "bg-violet-50 border-violet-200" },
              { value: "< 10s", label: "Analysis Time", icon: Zap, color: "text-amber-600", bg: "bg-amber-50 border-amber-200" },
            ].map((stat) => (
              <div key={stat.label} className="text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-center mb-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} border flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <div className={`text-3xl sm:text-4xl font-black ${stat.color}`}>{stat.value}</div>
                <div className="mt-1.5 text-sm font-medium text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-600 mb-6">
              <Star className="h-3.5 w-3.5" />
              Features
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
                stand out
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Our AI analyzes your resume against real job descriptions to help you land more interviews.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Target,
                title: "ATS Score Analysis",
                description: "Get an instant compatibility score showing exactly how well your resume matches what recruiters are looking for.",
                bg: "bg-indigo-50", border: "border-indigo-100 hover:border-indigo-300",
                iconBg: "bg-indigo-100", iconColor: "text-indigo-600", titleColor: "text-indigo-900",
              },
              {
                icon: Sparkles,
                title: "AI Resume Suggestions",
                description: "Receive personalized, actionable suggestions powered by Gemini AI to transform your resume's impact.",
                bg: "bg-violet-50", border: "border-violet-100 hover:border-violet-300",
                iconBg: "bg-violet-100", iconColor: "text-violet-600", titleColor: "text-violet-900",
              },
              {
                icon: FileText,
                title: "Keyword Gap Analysis",
                description: "Identify missing keywords and skills that ATS systems scan for, with exact recommendations to fix them.",
                bg: "bg-cyan-50", border: "border-cyan-100 hover:border-cyan-300",
                iconBg: "bg-cyan-100", iconColor: "text-cyan-600", titleColor: "text-cyan-900",
              },
              {
                icon: BarChart3,
                title: "Detailed Score Breakdown",
                description: "See individual scores for skills, experience, education, title match, and resume quality — not just one number.",
                bg: "bg-emerald-50", border: "border-emerald-100 hover:border-emerald-300",
                iconBg: "bg-emerald-100", iconColor: "text-emerald-600", titleColor: "text-emerald-900",
              },
              {
                icon: TrendingUp,
                title: "Cover Letter Generator",
                description: "Generate a tailored, professional cover letter for any job in seconds using your resume and the job description.",
                bg: "bg-amber-50", border: "border-amber-100 hover:border-amber-300",
                iconBg: "bg-amber-100", iconColor: "text-amber-600", titleColor: "text-amber-900",
              },
              {
                icon: Shield,
                title: "Analysis History",
                description: "Track your improvement over time. See every analysis you've run and compare scores across applications.",
                bg: "bg-pink-50", border: "border-pink-100 hover:border-pink-300",
                iconBg: "bg-pink-100", iconColor: "text-pink-600", titleColor: "text-pink-900",
              },
            ].map((feature) => (
              <div key={feature.title} className={`group rounded-2xl border ${feature.border} ${feature.bg} p-6 hover:scale-[1.02] hover:shadow-md transition-all duration-300`}>
                <div className={`w-11 h-11 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                </div>
                <h3 className={`text-base font-bold ${feature.titleColor} mb-2`}>{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-28 bg-slate-50 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-sm font-medium text-cyan-700 mb-6">
              <Zap className="h-3.5 w-3.5" />
              How it works
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
              From upload to insights{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-transparent">
                in 3 steps
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">Simple, fast, and powerful. No setup required.</p>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute top-12 left-[calc(16.67%-1px)] right-[calc(16.67%-1px)] h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent hidden sm:block" />
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  step: "01", title: "Upload Resume",
                  description: "Drag & drop your PDF or DOCX resume. Our AI parser extracts skills, experience, education, and projects.",
                  color: "from-indigo-500 to-blue-600", shadow: "shadow-indigo-200",
                },
                {
                  step: "02", title: "Add Job Description",
                  description: "Paste any job description. We extract required skills, experience level, and key requirements automatically.",
                  color: "from-violet-500 to-purple-600", shadow: "shadow-violet-200",
                },
                {
                  step: "03", title: "Get Your Score",
                  description: "Receive a full ATS score breakdown, matched skills, gaps, AI suggestions, and a cover letter — instantly.",
                  color: "from-cyan-500 to-teal-600", shadow: "shadow-cyan-200",
                },
              ].map((item) => (
                <div key={item.step} className="relative text-center bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`mx-auto mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-xl ${item.shadow} text-xl font-black text-white`}>
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 shadow-2xl shadow-indigo-200">
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "32px 32px",
              }}
            />
            <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm text-white mb-8">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
                Free to use · No credit card required
              </div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-6">
                Ready to land more interviews?
              </h2>
              <p className="text-lg text-white/80 max-w-xl mx-auto mb-10">
                Join thousands of job seekers who have boosted their callback rates with AI-powered resume optimization.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <button className="cursor-pointer group flex items-center gap-2.5 px-10 py-4 text-base font-bold text-indigo-700 bg-white rounded-2xl hover:bg-white/95 transition-all shadow-xl hover:-translate-y-0.5">
                    Create Free Account
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/login">
                  <button className="cursor-pointer px-10 py-4 text-base font-medium text-white border border-white/30 rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all">
                    Sign In
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold text-slate-900">ResumeAI</span>
            </div>
            <p className="text-sm text-slate-500">Built to help you land your dream job.</p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <a href="#features" className="cursor-pointer hover:text-slate-900 transition-colors">Features</a>
              <a href="#how-it-works" className="cursor-pointer hover:text-slate-900 transition-colors">How it works</a>
              <Link href="/login" className="cursor-pointer hover:text-slate-900 transition-colors">Sign in</Link>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
} 