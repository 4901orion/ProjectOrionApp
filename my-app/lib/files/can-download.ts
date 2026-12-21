import { getCurrentUser } from "@/lib/auth/roles";
import type { Role } from "@/lib/auth/role-config";

// Office roles that may open applicants' uploaded files.
export const ALLOWED_ROLES: Role[] = ["reviewer", "staff", "chair", "admin"];

export type DownloadCheck =
  | { ok: true; userId: string }
  | { ok: false; status: 401 | 403; reason: string };
  
export async function canDownloadFiles(): Promise<DownloadCheck> {
  const user = await getCurrentUser();
  if (!user) {
    return { ok: false, status: 401, reason: "Please log in and finish two-factor login." };
  }
  if (!user.roles.some((r) => ALLOWED_ROLES.includes(r))) {
    return { ok: false, status: 403, reason: "You don't have access to applicant files." };
  }
  return { ok: true, userId: user.id };
}