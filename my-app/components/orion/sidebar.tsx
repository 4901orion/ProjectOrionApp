"use client";

import {
  BarChart3,
  CheckCircle2,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/protected", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/protected/final-decisions",
    label: "Final Decisions",
    icon: CheckCircle2,
  },
  {
    href: "/protected/applications",
    label: "All Applications",
    icon: FileText,
  },
  { href: "/admin", label: "Form Builder", icon: Settings },
  {
    href: "/protected/reports-metrics",
    label: "Reports & Metrics",
    icon: BarChart3,
  },
  { href: "/protected/audit-log", label: "Audit Log", icon: LockKeyhole },
];

export function OrionSidebar() {
  const pathname = usePathname();

  return (
    <aside className="orion-sidebar">
      <nav className="nav flex-column orion-nav" aria-label="Dashboard">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/protected" && pathname.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              className={`nav-link d-flex align-items-center gap-3 ${active ? "active" : ""}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
