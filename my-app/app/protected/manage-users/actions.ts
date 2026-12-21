//code only ever runs on the server, so the service-role key stays secret
"use server";

import {createAdminClient} from "@/lib/supabase/admin";
import { isRole } from "@/lib/auth/role-config";
import { requireRole } from "@/lib/auth/roles";
import { revalidatePath } from "next/cache";

export async function setUserRole( 
    userID: string,
    role: string,
    give: boolean)
{
    const me =await requireRole("admin","staff","chair");
    
    if (!isRole(role)) {
        return {error: "Invalid role"};
    }

    if (me.id === userID) {
        return {error: "You cannot change your own role"};
    }

    //stops staff and chair from giving or removing the admin role, only admins can do that
    if (role === "admin" && !me.roles.includes("admin")) {
        return {error: "Only admins can give or remove the admin role"};
    }

    const admin = createAdminClient();
    const { data, error } = await admin.auth.admin.getUserById(userID);
    if (error || !data.user) {
        return {error: "User not found"};
    }

    const raw = data.user.app_metadata?.roles;
    const current = Array.isArray(raw) ? raw.filter(isRole) : [];

    let next;
    //if give is true, add the role to the list
    if (give===true) {
        next = [...new Set([...current, role])];
    }
    //if give is false, remove the role from the list
    //walks through the list and keeps each item r only if it's not the role we're removing.
    else {
        next = current.filter((r) => r !== role)
    }

    const { error: updateError } = 
        await admin.auth.admin.updateUserById(
            userID, { app_metadata: { roles: next }}
        );

    if (updateError) {
        return { error: updateError.message };
    }

    //tells Next.js the page's data changed, so the list redraws with the new roles, so it shows the new role immediately
    revalidatePath("/protected/manage-users");
    
    //return an object with error set to null, which means success
    return { error: null };
}
