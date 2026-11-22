import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { UniversityOfWinnipegLogo } from "@/components/university-of-winnipeg-logo";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export function OrionHeader() {
  return (
    <header className="orion-header">
      <Link href="/protected" className="orion-brand">
        <UniversityOfWinnipegLogo width={150} className="orion-logo" />
        <span>Orion Ethics Review System</span>
      </Link>
      <div className="orion-user-controls">
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </header>
  );
}
