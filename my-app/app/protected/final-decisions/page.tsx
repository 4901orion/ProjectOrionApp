import { PAGE_ROLES } from "@/lib/auth/role-config";
import { requireRole } from "@/lib/auth/roles";

export default async function FinalDecisionsPage() {

  await requireRole(...PAGE_ROLES.finalDecisions);
  return (
    <div className="p-4">
      <h1 className="h2 fw-bold mb-1">Final Decisions</h1>
    </div>
  );
}
