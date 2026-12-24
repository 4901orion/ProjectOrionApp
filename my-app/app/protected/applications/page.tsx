import FileUpload from "@/components/uploads/file-upload";
import { PAGE_ROLES } from "@/lib/auth/role-config";
import { requireRole } from "@/lib/auth/roles";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function ApplicationsPage() {

  await requireRole(...PAGE_ROLES.applications);
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (!userId) {
    redirect("/auth/login");
  }

  return (
    <div className="p-4">
      <h1 className="h2 fw-bold mb-4">All Applications</h1>
      <FileUpload userId={userId} />
    </div>
  );
}
