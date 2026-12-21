import {cache} from 'react';
import { redirect } from "next/navigation";

import {createClient} from '@/lib/supabase/server'
import {createAdminClient} from '@/lib/supabase/admin';

import { isRole, ROLE_ORDER, type Role } from '@/lib/auth/role-config';

//cookie name for the role switcher. 
// The cookie only says which role user want. The server checks they actually hold it
import {cookies} from 'next/headers';
import { SKIP_2FA } from './dev';
export const ACTIVE_ROLE_COOKIE = "orion_active_role";

export type CurrentUser = {
  id: string;
  email: string;
  roles: Role[];
  activeRole: Role | null;
};

function rolesFrom(appMetadata: Record<string, unknown> | undefined)
    : Role[] {
        //held roles = roles the person has, empty = Unassigned
        const held = new Set<Role> ();
        const raw = appMetadata?.roles;
        if (Array.isArray(raw)) {
            for (const role of raw) {
                if (isRole(role)) {
                    held.add(role);
                }
            }
        }
        //walk the order list and keeps only roles the person holds, so the result is always sorted senior-first.
        return ROLE_ORDER.filter(role => held.has(role));
}

export const getCurrentUser = 
    //wraps the function so it runs only once per page load, not multiple as The layout, header and page might all call getCurrentUser() 
    cache(
        async (): Promise<CurrentUser | null> => {
        const supabase = await createClient();
        const { data } = await supabase.auth.getClaims();
        const claims = data?.claims;

        //SKIP_2FA is true only in development, so in production this will always check for aal2
        if (!claims || (!SKIP_2FA && claims.aal !== "aal2")) return null;
        
        const admin =  createAdminClient();
        const { data: fresh } = await admin.auth.admin.getUserById(claims.sub);

        const roles = rolesFrom(fresh?.user?.app_metadata);
        //get the cookie jar, find our cookie, and take its value
        //?. gives undefined if there's no such cookie, instead of crashing
        const picked = (await cookies()).get(ACTIVE_ROLE_COOKIE)?.value;
        
        //if the cookie is a valid role and the user holds it, use it. Otherwise, use the first role in the list or null if undefined
        const activeRole = isRole(picked) && roles.includes(picked) ? picked : (roles[0]?? null);
        return {
            id: claims.sub,
            //use the email, or an empty string if there isn't one
            email: claims.email ?? "",
            roles: roles,
            activeRole: activeRole,
        };
    });

    export async function requireRole(...allowed: Role[]): Promise<CurrentUser> {
        const user = await getCurrentUser();
        if (!user) {
            redirect("/auth/login");
        }

        if (!user.activeRole || !allowed.includes(user.activeRole)) {
            redirect("/protected?denied=1");
        }
        return user;
    }
