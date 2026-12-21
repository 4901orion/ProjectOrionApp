// app/waiting/page.tsx  (new file)
import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { getCurrentUser } from "@/lib/auth/roles";

export default async function WaitingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");
  if (user.activeRole) redirect("/protected");

  return (
    <main className="container py-5" style={{ maxWidth: 560 }}>
      <h1 className="h4">Your account is waiting for a role</h1>
      <p>
        Thanks for signing up, {user.email}. Research office staff will give
        your account a role soon. Until then you can&apos;t open applications.
      </p>
      <div className="d-flex gap-2">
        <Link href="/protected" className="btn btn-primary">Check again</Link>
        <LogoutButton />
      </div>
    </main>
  );
}
