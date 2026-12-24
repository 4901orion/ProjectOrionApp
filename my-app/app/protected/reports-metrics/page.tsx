import { PAGE_ROLES } from "@/lib/auth/role-config";
import { requireRole } from "@/lib/auth/roles";

type ProgressItem = {
  label: string;
  days: number;
  max: number;
  color: string;
};

type Renewal = {
  protocol: string;
  pi: string;
  expires: string;
  days: number;
  alert: boolean;
};

const topStats = [
  { title: "TOTAL SUBMISSIONS", value: "?", sub: "?" },
  { title: "MEDIAN REVIEW TIME", value: "?", sub: "?" },
  { title: "APPROVAL RATE", value: "?", sub: "?" },
  { title: "AMENDMENTS", value: "?", sub: "?" },
];

const applicationsByMonth = [
  { month: "Sep 2026", value: 7, max: 7 },
  { month: "Aug 2026", value: 5, max: 7 },
  { month: "Jul 2026", value: 2, max: 7 },
  { month: "Jun 2026", value: 4, max: 7 },
  { month: "May 2026", value: 6, max: 7 },
  { month: "Apr 2026", value: 3, max: 7 },
];

const reviewTurnaround: ProgressItem[] = [];
const timeStages: ProgressItem[] = [];
const upcomingRenewals: Renewal[] = [];

function ProgressRows({ items }: { items: ProgressItem[] }) {
  return items.map((item) => (
    <div className="d-flex align-items-center" key={item.label}>
      <div className="orion-chart-label text-muted text-truncate">
        {item.label}
      </div>
      <div className="orion-progress-track flex-grow-1 mx-3">
        <div
          className="orion-progress-fill"
          style={{
            width: `${(item.days / item.max) * 100}%`,
            backgroundColor: item.color,
          }}
        />
      </div>
      <div className="orion-chart-value fw-bold text-end">{item.days}</div>
    </div>
  ));
}

export default async function ReportsMetricsPage() {
  await requireRole(...PAGE_ROLES.reports);

  return (
    <div className="orion-reports p-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start mb-4 gap-3">
        <div>
          <h1 className="h2 fw-bold mb-1">Reports &amp; Metrics</h1>
          <p className="text-muted mb-0">
            Find bottlenecks across the review pipeline. All figures filterable
            by time period.
          </p>
        </div>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm orion-report-select"
            defaultValue="12"
            aria-label="Report period"
          >
            <option value="12">Last 12 months</option>
            <option value="6">Last 6 months</option>
            <option value="3">Last 3 months</option>
          </select>
          <button type="button" className="btn btn-outline-secondary btn-sm px-3">
            Export
          </button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {topStats.map((stat) => (
          <div className="col-12 col-md-6 col-xl-3" key={stat.title}>
            <div className="card h-100 shadow-sm border-0 orion-stat-card">
              <div className="card-body">
                <h2 className="orion-stat-title text-muted fw-bold mb-2">
                  {stat.title}
                </h2>
                <p className="orion-stat-value fw-bold mb-1">{stat.value}</p>
                <p className="text-muted small mb-0">{stat.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold mb-4">Applications by month</h2>
              <div className="d-flex flex-column gap-3">
                {applicationsByMonth.map((item) => (
                  <div className="d-flex align-items-center" key={item.month}>
                    <div className="orion-chart-label text-muted">{item.month}</div>
                    <div className="orion-progress-track flex-grow-1 mx-3">
                      <div
                        className="orion-progress-fill orion-progress-navy"
                        style={{ width: `${(item.value / item.max) * 100}%` }}
                      />
                    </div>
                    <div className="orion-chart-value fw-bold text-end">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h2 className="h5 fw-bold mb-4">
                Average review turnaround by reviewer
              </h2>
              <div className="d-flex flex-column gap-3 flex-grow-1">
                <ProgressRows items={reviewTurnaround} />
              </div>
              <p className="text-muted small mt-4 mb-0">
                Days from assignment to recommendation. Values above 20 days are
                flagged.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h2 className="h5 fw-bold mb-4">Time with applicant vs. board</h2>
              <div className="d-flex flex-column gap-3 flex-grow-1">
                <ProgressRows items={timeStages} />
              </div>
              <p className="text-muted small mt-4 mb-0">
                Share of total cycle time. The largest block is time spent waiting
                on applicants.
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold mb-4">Upcoming renewals</h2>
              <div className="table-responsive">
                <table className="table align-middle mb-0 orion-table">
                  <thead>
                    <tr>
                      <th>Protocol</th>
                      <th>PI</th>
                      <th>Expires</th>
                      <th className="text-end">Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingRenewals.map((row) => (
                      <tr key={row.protocol}>
                        <td className="fw-bold">{row.protocol}</td>
                        <td>{row.pi}</td>
                        <td className="text-muted">{row.expires}</td>
                        <td className="text-end">
                          <span
                            className={`orion-days-badge ${row.alert ? "orion-days-alert" : "orion-days-normal"}`}
                          >
                            {row.days}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
