import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { UniversityOfWinnipegLogo } from "@/components/university-of-winnipeg-logo";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

//role switcher imports
import { RoleSwitcher } from "@/components/orion/role-switcher";
import { getCurrentUser } from "@/lib/auth/roles";

export async function OrionHeader() {
  const user = await getCurrentUser();
  
  return (
    <header className="orion-header">
      <Link href="/protected" className="orion-brand">
        <UniversityOfWinnipegLogo width={150} className="orion-logo" />
        <span>Orion Ethics Review System</span>
      </Link>
      

      <div className="orion-user-controls d-flex align-items-center  gap-3">
        <div className="orion-role-switcher">
          
          {/* If the user has an active role, show the role switcher. If not, show "Unassigned" */}
          {user && (user.activeRole ? 
            (
              <RoleSwitcher roles={user.roles} active={user.activeRole} />
            )
            : 
            (
              <span className="badge text-bg-light border">
                Unassigned
              </span>
            )
          )}
        </div>

        <>
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
        </>
      </div>
    </header>
  );
}
