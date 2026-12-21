"use client";

import { useState, useTransition } from "react";

import {switchRole} from "@/app/protected/role-actions";
import { ROLE_LABELS, type Role } from "@/lib/auth/role-config";

export function RoleSwitcher(
    //props are destructured in the parameter list, so we can just use them directly instead of props.roles and props.active
    { roles, active }: { roles: Role[]; active: Role }) 
    {
        const [pending, startTransition] = useTransition();
        const [error, setError] = useState<string | null>(null);

        //if the user has only one role, don't show a dropdown, just show the role name in a badge
        if (roles.length < 2)    
        {
            return <span className="badge text-bg-light border">
                {ROLE_LABELS[active]}
                </span>;
        }

        //otherwise, show a dropdown with all the roles the user has
        return(
            <>
                <select
                    className="form-select form-select-sm border rounded shadow-sm"
                    aria-label="Role switcher"
                    value={active}
                    disabled={pending}
                    //when the user changes the dropdown, call the switchRole server action with the new role. 
                    // Use startTransition to avoid blocking the UI while waiting for the server action to complete
                    onChange={(e) => {
                        const role = e.target.value;
                        startTransition(async () => {
                            const result = await switchRole(role);
                            if (result?.error) {
                                setError(result?.error);
                            }
                        });
                    }}
                >
                
                    {/* map over the roles. turns each role into an option, using the role as the key and value, and the label from ROLE_LABELS as the display text */}
                    {roles.map((role) => (
                            <option key={role} value={role}>
                                {ROLE_LABELS[role]}
                            </option>
                        ))}
                </select>
                
                {error && <span className="text-danger ms-2">{error}</span>}
            </>
        )
    }