import { requireRole } from "@/lib/auth/roles";
import { PAGE_ROLES } from "@/lib/auth/role-config";

import nextlyConfig from "@/nextly.config";
import { getNextly } from "nextly";
import Link from "next/link";

type FormSummary = { 
    id: string;
    slug: string;
    name?: string;
    title?: string; 
    description?: string | null;
}

export default async function NewApplicationPage() {
    await requireRole(...PAGE_ROLES.apply)

    const nextly = await getNextly({ config: nextlyConfig });
    const result = await nextly.find({
        collection: "forms",
        where: { status: { equals: "published" } },
        overrideAccess: true,
    });

    const forms = (result.items ?? []) as FormSummary[]

    return (
        <div className="p-4 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">New Application</h1>
            <p className="ext-muted mb-4">Select a form to start your application.</p>
            <div className="list-group">
                {forms.map((form) => (
                    <Link
                        key={form.id}
                        href={`/protected/apply/${form.slug}`}
                        className="list-group-item list-group-item-action d-flex gap-3 align-items-start py-3 m-1 rounded border-2"
                    >
                    <div>
                        <div className="fw-semibold">{form.name ?? form.title ?? form.slug}</div>
                        {form.description && <div className="small text-muted">{form.description}</div>}
                    </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}