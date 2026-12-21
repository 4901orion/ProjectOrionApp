import { requireRole } from "@/lib/auth/roles";
import { PAGE_ROLES } from "@/lib/auth/role-config";
import { createAdminClient } from "@/lib/supabase/admin";
import { User, Users} from "lucide-react";
import { RoleButtons } from "@/app/protected/manage-users/role-buttons";

export default async function ManageUsersPage() {

    //require the user to have one of these roles, if not, redirect to login or denied page
    await requireRole(...PAGE_ROLES.manageUsers);
    const admin = createAdminClient();

    const { data, error } = await admin.auth.admin.listUsers({ perPage: 100 });
    //user are in data.users, which is an array of user objects
    
    if (error) {
        throw new Error("Failed to fetch users: " + error.message);
    }

    const people = data.users.map((u) => ({
        id: u.id,
        email: u.email ?? "(no email)",
        roles: (Array.isArray(u.app_metadata?.roles) ? u.app_metadata.roles : []) as string[],
    })
    ).sort((a, b) => a.roles.length-b.roles.length );

    const waiting = people.filter((u) => u.roles.length === 0).length;

    return (
        <div className="orion-manage-users p-4">
            <h1 className="mb-4"> Manage Users</h1> 
            <p className="text-muted mb-4"> {people.length} accounts, {waiting} waiting for a role</p>       

            <div className="card shadow-sm">
                <ul className="list-group list-group-flush">
                {people.map((p) => {
                    const roles: string[] = p.roles;
                        return (
                                <li key={p.id} className="list-group-item py-3">
                                    <div className="d-flex flex-wrap align-items-center gap-3">         
                                        <div className="d-flex align-items-center gap-2 flex-grow-1" style={{ minWidth: 240 }}>
                                            <User/> 
                                            <span className="flex-grow-1 semi-bold">{p.email}</span>
                                            {p.roles.length === 0?
                                                (<span className="badge text-bg-warning">Unassigned</span>)
                                                : 
                                                (p.roles.map((r) => (<span key={r} className="badge text-bg-light border">{r}</span>)))
                                                }
                                        </div>
                                        <RoleButtons userID={p.id} roles={roles}/> 
                                    </div>
                                </li>
                        );
                })}
                </ul>
            </div>
        </div>
    );
}
