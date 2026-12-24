"use client";

import {
  BarChart3,
  CheckCircle2,
  FilePlus,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  Settings,
  UserRoundCog
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { PAGE_ROLES, ROLES, type Role } from "@/lib/auth/role-config";

type SidebarLink = {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: Role[];
};

const links: SidebarLink[] =[
  // ...ROLES is an array of all roles, so we can use it to show the dashboard link to all roles
  // as const made ROLES read-only. Role[] expects a normal list, so give it a copy using ...ROLES
  { href: "/protected", 
    label: "Dashboard", 
    icon: LayoutDashboard, 
    roles: PAGE_ROLES.dashboard }, // all roles can see the dashboard, but only some can see the applications page
  
  {
    href: "/protected/final-decisions",
    label: "Final Decisions",
    icon: CheckCircle2,
    roles: PAGE_ROLES.finalDecisions
  },
  {
    href: "/protected/applications",
    label: "All Applications",
    icon: FileText,
    roles: PAGE_ROLES.applications
  },

  { 
    href: "/admin", 
    label: "Form Builder", 
    icon: Settings, 
    roles: PAGE_ROLES.manageUsers },
  {
    href: "/protected/reports-metrics",
    label: "Reports & Metrics",
    icon: BarChart3,
    roles: PAGE_ROLES.reports
  },
  { href: "/protected/audit-log", 
    label: "Audit Log", 
    icon: LockKeyhole, 
    roles: PAGE_ROLES.auditLog },
  {
    href: "/protected/manage-users",
    label: "Manage Users",
    icon: UserRoundCog,
    roles: PAGE_ROLES.manageUsers
  },
  {
    href: "/protected/apply",
    label: "New Application",
    icon: FilePlus,
    roles: PAGE_ROLES.apply
  }
];

export function OrionSidebar( {role}: {role: Role}) {
  // useSelectedLayoutSegment returns the current segment of the URL, which we can use to determine which link is active
  const segment = useSelectedLayoutSegment();
  const currentHref = segment ? `/protected/${segment}` : "/protected";
  
  return (
    <aside className="orion-sidebar">
      <nav className="nav flex-column orion-nav" aria-label="Dashboard">
        
        {/* filter the links to only show the ones that the user has the role for, then map over them to create a Link for each one */}
        {links.filter((link)=> link.roles.includes(role))
            .map(({ href, label, icon: Icon }) => {
              // check if the current href matches the link href to determine if it is active
              const active = currentHref === href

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
              })
        }
      </nav>
    </aside>
  );
}
