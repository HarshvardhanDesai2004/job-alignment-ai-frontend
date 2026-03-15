"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  FileText,
  BarChart3,
  Sparkles,
  History,
  LogOut,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  FileSignature,
} from "lucide-react";
import SidebarItem from "./SidebarItem";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const router = useRouter();
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(true); // <-- Start collapsed

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/upload", icon: Upload, label: "Upload Resume" },
    { href: "/job-description", icon: FileText, label: "Job Description" },
    { href: "/results", icon: BarChart3, label: "Analysis" },
    { href: "/ai-suggestions", icon: Sparkles, label: "AI Suggestions" },
    { href: "/history", icon: History, label: "My Activities" },
    { href: "/cover-letter", icon: FileSignature, label: "Cover Letter" },
  ];

  return (
    <aside
      className={`
        ${collapsed ? "w-[72px]" : "w-64"}
        bg-card border-r border-border h-screen flex flex-col transition-all duration-300
        sticky top-0
      `}
    >
      {/* Header */}
      <div className={`p-4 border-b border-border flex items-center ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed ? (
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => router.push("/dashboard")} // <-- added route
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FileSearch className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">ResumeAI</span>
          </div>
        ) : (
          <div 
            className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center cursor-pointer"
            onClick={() => router.push("/dashboard")} // <-- added route
          >
            <FileSearch className="w-5 h-5 text-primary-foreground" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors ${collapsed ? "hidden md:block absolute -right-3 top-6 bg-card border border-border shadow-sm" : ""}`}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <button
          onClick={handleLogout}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
            text-destructive hover:bg-destructive/10 transition-all duration-200
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={20} />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
