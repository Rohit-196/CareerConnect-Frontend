import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { CalendarDays, ClipboardList, SearchX } from "lucide-react";

import { Button, buttonVariants } from "./ui/button";
import PageShell from "./PageShell";
import CompanyLogo from "./CompanyLogo";
import StatusBadge from "./StatusBadge";
import useGetAppliedJobs from "./hooks/useGetAppliedJobs";

const getStatus = (status) => {
  const normalized = status?.toLowerCase();

  if (normalized === "accepted") return "accepted";
  if (normalized === "rejected") return "rejected";

  return "pending";
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const AppliedJobs = () => {
  useGetAppliedJobs();

  const { allAppliedJobs = [] } = useSelector((store) => store.job);

  const [activeFilter, setActiveFilter] = useState("all");

  const stats = useMemo(
    () => ({
      total: allAppliedJobs.length,
      accepted: allAppliedJobs.filter(
        (app) => getStatus(app.status) === "accepted"
      ).length,
      rejected: allAppliedJobs.filter(
        (app) => getStatus(app.status) === "rejected"
      ).length,
      pending: allAppliedJobs.filter(
        (app) => getStatus(app.status) === "pending"
      ).length,
    }),
    [allAppliedJobs]
  );

  const filteredJobs = useMemo(() => {
    if (activeFilter === "all") return allAppliedJobs;

    return allAppliedJobs.filter(
      (application) => getStatus(application.status) === activeFilter
    );
  }, [allAppliedJobs, activeFilter]);

  const filterOptions = [
    { label: "All", value: "all", count: stats.total },
    { label: "Pending", value: "pending", count: stats.pending },
    { label: "Accepted", value: "accepted", count: stats.accepted },
    { label: "Rejected", value: "rejected", count: stats.rejected },
  ];

  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <h1 className="text-h1">Applied jobs</h1>
        <p className="mt-2 text-muted-foreground">
          Every application you've sent, and where each one stands.
        </p>

        <div
          role="group"
          aria-label="Filter applications by status"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((filter) => {
            const active = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.value)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card hover:border-primary/40"
                }`}
              >
                {filter.label}
                <span
                  className={`tabular text-xs ${
                    active
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredJobs.length > 0 ? (
          <ul className="mt-6 flex flex-col gap-3">
            {filteredJobs.map((application) => {
              const job = application.job;
              const status = getStatus(application.status);
              const title = job?.title || "Job unavailable";

              return (
                <li key={application._id}>
                  <article className="relative flex flex-col gap-4 rounded-xl border bg-card p-5 transition duration-150 hover:border-primary/40 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                      <CompanyLogo company={job?.company} className="size-12" />

                      <div className="min-w-0">
                        <h2 className="break-words font-heading text-base font-semibold">
                          {job?._id ? (
                            <Link
                              to={`/jobs/description/${job._id}`}
                              className="transition-colors duration-150 after:absolute after:inset-0 hover:text-primary"
                            >
                              {title}
                            </Link>
                          ) : (
                            title
                          )}
                        </h2>

                        <p className="truncate text-sm text-muted-foreground">
                          {job?.company?.name || "Company unavailable"}
                        </p>

                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays
                            className="size-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          Applied on {formatDate(application.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <StatusBadge status={status} />
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
              {allAppliedJobs.length === 0 ? (
                <ClipboardList className="size-6" aria-hidden="true" />
              ) : (
                <SearchX className="size-6" aria-hidden="true" />
              )}
            </span>

            <h2 className="mt-4 font-heading text-lg font-semibold">
              {allAppliedJobs.length === 0
                ? "You haven't applied to any jobs yet"
                : `No ${activeFilter} applications`}
            </h2>

            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              {allAppliedJobs.length === 0
                ? "When you apply, the job shows up here with its status, so you can follow it without leaving the page."
                : "Try another status to see your other applications."}
            </p>

            {allAppliedJobs.length === 0 ? (
              <Link
                to="/jobs"
                className={buttonVariants({ className: "mt-6 min-h-11 px-6" })}
              >
                Find jobs
              </Link>
            ) : (
              <Button
                variant="outline"
                className="mt-6 min-h-11 px-6"
                onClick={() => setActiveFilter("all")}
              >
                Show all applications
              </Button>
            )}
          </div>
        )}
      </section>
    </PageShell>
  );
};

export default AppliedJobs;