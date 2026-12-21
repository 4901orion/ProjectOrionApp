/**
 * Role list and labels for the whole app.
 *
 * - ROLES: every role that exists. Add a new role here first; the Role type and TypeScript checks update automatically.
 * - ROLE_LABELS: the name shown on screen for each role.
 * - ROLE_ORDER: most senior first. A user starts in their top role.
 * - isRole(): checks a value from outside (database, cookie) is a real role before we trust it.
 *
 * Where roles are stored: Supabase app_metadata.roles, e.g. ["reviewer","chair"].
 * Everyone is an applicant automatically, so it is never stored.
 * No server code in this file: the browser (role switcher) imports it too.
 */

//list of const roles in the system that must never change
export const ROLES=
    ["researcher","reviewer","staff","chair","admin"] as const;

//turns that list into a type. It reads as "any item of ROLES"
//Like our the enums in java
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: 
    Record<Role, string> = {
        researcher: "Researcher",
        reviewer: "Reviewer",
        staff: "Research office staff",
        chair: "Ethics board chair",
        admin: "Admin",
    };

// check if external data is valid before trusting it. 
// This is used in the role switcher and in the server code that reads the cookie.
export function isRole(value: unknown): 
    value is Role {
        return typeof value === "string" 
            && (ROLES as readonly String[]).includes(value)
    }

export const ROLE_ORDER: 
    Role[] = ["admin","chair","staff","reviewer","researcher"];

export const PAGE_ROLES = {
  dashboard:      [...ROLES], 
  manageUsers:    ["staff", "chair", "admin"],
  applications:   ["reviewer", "staff", "chair", "admin"],
  apply:          ["researcher"],
  finalDecisions: ["chair"],
  reports:        ["staff", "chair", "admin"],
  auditLog:       ["chair", "admin"],
} satisfies Record<string, Role[]>;
// satisfies checks that every list of roles is valid prevents typos in the role names. 
