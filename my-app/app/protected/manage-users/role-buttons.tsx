"use client";
import { useState, useTransition } from "react";
import { ROLES } from "@/lib/auth/role-config";
import {setUserRole} from "@/app/protected/manage-users/actions";

export function RoleButtons({userID, roles}: {userID: string; roles: string[]}) {
    const [pending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);

    return (
        <div className="role-button d-flex flex-wrap gap-1 align-items-center">
            {ROLES.map((role) => {
                const hasRole = roles.includes(role);
                
                return(
                    <button
                        className={hasRole ? "btn btn-sm btn-secondary" : "btn btn-sm btn-outline-secondary"}
                        key={role}
                        disabled={pending}
                        onClick={() => {
                            startTransition(async () => {
                                //call the setUserRole server action,if the user has the role, remove it; if not, add it)
                                const result = await setUserRole(userID, role, !hasRole);
                                //null if success, clears any old error messages
                                setError(result.error);     
                            });
                        }}>

                        {hasRole? "-"+role : "+"+role}
                    </button>
                );
            })}

            {/* if there's an error, show it in red text next to the buttons */}
            {error && <span className="text-danger ms-2">{error}</span>}
        </div>
    );
}