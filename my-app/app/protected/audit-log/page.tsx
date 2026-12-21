import { PAGE_ROLES } from "@/lib/auth/role-config";
import { requireRole } from "@/lib/auth/roles";
 

const auditData = [
  {
    timestamp: "?",
    user: "Tolu",
    action: "He did a thing",
    record: "?",
    detail: "?",
  },
];

export default async function AuditLogPage() {
  
  // only allow users with the roles in PAGE_ROLES.auditLog to access this page
  await requireRole(...PAGE_ROLES.auditLog);

  return (
    <div className="orion-audit p-4">
      <div className="mb-4" style={{ maxWidth: 900 }}>
        <h1 className="h2 fw-bold mb-1">Audit Log</h1>
        <p className="text-muted mb-0">
          Every status change, decision, comment, and document upload is logged
          with timestamp and user (FR19). Personal information access is recorded
          for PIPEDA compliance.
        </p>
      </div>

      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table align-middle mb-0 orion-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Record</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {auditData.map((row, index) => (
                <tr key={index}>
                  <td className="fw-semibold font-monospace">{row.timestamp}</td>
                  <td className="fw-semibold">{row.user}</td>
                  <td className="text-muted">{row.action}</td>
                  <td className="fw-semibold">{row.record}</td>
                  <td className="text-muted">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
