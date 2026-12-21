// turns exported functions into server actions, which can be called from the client
"use server";

import { cookies } from "next/headers";
import {redirect} from "next/navigation";
import {ACTIVE_ROLE_COOKIE, getCurrentUser} from "@/lib/auth/roles";
import {isRole} from "@/lib/auth/role-config";  

//accept browser string as role, not Role(enum type)
export async function switchRole(role: string) {
    //get the current user, which checks the cookie and the database
    const user = await getCurrentUser();
    if (!user) {
        redirect("/auth/login");
    }
    if (!isRole(role) || !user.roles.includes(role)) {
        return {error: "You donot have that role anymore. Please refresh the page and try again."};
    }

    (await cookies()).set(ACTIVE_ROLE_COOKIE, role,{
        httpOnly: true,     //javascript can't read it, so the user can't fake it
        sameSite: "lax",    //browser only sends it to our site, not other sites
        secure: process.env.NODE_ENV === "production", // only send over https in production
        path: "/",
        }
    );
    redirect("/protected");
}

