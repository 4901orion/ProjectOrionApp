import { OrionHeader } from "@/components/orion/header";
import { OrionSidebar } from "@/components/orion/sidebar";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/roles";

export default async function ProtectedLayout(
  {children}: {children: React.ReactNode;}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/login");
  }

  if (!user.activeRole) {
    redirect("/waiting");
  }

    return (
      <main className="orion-shell">
        <OrionHeader />

        <div className="orion-body">
          <OrionSidebar role={user.activeRole} />
          <section className="orion-content">{children}</section>
        </div>
      </main>
    );
}
