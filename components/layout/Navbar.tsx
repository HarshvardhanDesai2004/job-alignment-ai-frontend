"use client";

import { useAuth } from "@/context/AuthContext";
import { Moon, Sun, Bell, Search, LogOut, FileText, FileCheck, BarChart3 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "@/services/api";

interface Notification {
  id: string;
  type: "resume" | "job" | "analysis";
  title: string;
  date: string;
}

export default function Navbar() {
  const { user, darkMode, toggleDarkMode, logout } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState("");

  const [openProfile, setOpenProfile] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/dashboard?search=${query}`);
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setOpenProfile(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setOpenNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get<Notification[]>("/api/dashboard/activity");
        setNotifications(
          res.data.map((item, index) => ({ ...item, id: item.date + index }))
        );
      } catch (err) {
        console.error("Failed to fetch notifications:", err);
      }
    };
    fetchNotifications();
  }, []);

  // helper to pick icon based on type
  const getIcon = (type: string) => {
    switch (type) {
      case "resume":
        return <FileCheck className="w-4 h-4 text-green-500" />;
      case "job":
        return <FileText className="w-4 h-4 text-blue-500" />;
      case "analysis":
        return <BarChart3 className="w-4 h-4 text-amber-500" />;
      default:
        return <FileText className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between sticky top-0 z-10">

      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dashboard..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-muted border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </form>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setOpenNotifications(!openNotifications)}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors relative"
            aria-label="Notifications"
          >
            <Bell size={20} />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            )}
          </button>

          {openNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto">
              <div className="px-4 py-2 border-b border-border font-semibold text-foreground">
                Notifications
              </div>
              {notifications.length === 0 ? (
                <p className="text-sm text-muted-foreground p-4 text-center">
                  No notifications
                </p>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="flex items-start gap-2 px-4 py-3 hover:bg-muted transition-colors"
                  >
                    <div className="mt-1">{getIcon(notif.type)}</div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{notif.title}</p>
                      <span className="text-xs text-muted-foreground">
                        {new Date(notif.date).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* User Avatar + Dropdown */}
        <div
          className="relative flex items-center gap-3 pl-3 border-l border-border cursor-pointer"
          ref={profileRef}
          onClick={() => setOpenProfile(!openProfile)}
        >
          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>

          {/* Name + Email */}
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-foreground">{user?.name || "User"}</p>
            <p className="text-xs text-muted-foreground">{user?.email || "user@example.com"}</p>
          </div>

          {/* Dropdown */}
          {openProfile && (
            <div className="absolute right-0 top-14 w-56 bg-card border border-border rounded-xl shadow-lg z-50">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-muted"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}