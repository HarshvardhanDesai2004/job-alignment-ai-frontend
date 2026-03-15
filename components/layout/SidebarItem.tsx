"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  collapsed?: boolean;
}

export default function SidebarItem({ href, icon: Icon, label, collapsed }: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className="w-full">
      <div
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
          ${isActive
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }
          ${collapsed ? "justify-center" : ""}
        `}
      >
        <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
        {!collapsed && (
          <span className={`text-sm font-medium ${isActive ? "font-semibold" : ""}`}>
            {label}
          </span>
        )}
      </div>
    </Link>
  );
}
