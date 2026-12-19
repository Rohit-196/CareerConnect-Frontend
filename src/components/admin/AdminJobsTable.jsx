import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Eye, SearchX, Users, BriefcaseBusiness } from "lucide-react";
import { buttonVariants } from "../ui/button";
import CompanyLogo from "../CompanyLogo";
import { formatDate } from "@/lib/formatDate";
import { useSelector } from "react-redux";

const AdminJobsTable = () => {
  const { allAdminJobs = [], searchJobByText } = useSelector(
    (store) => store.job
  );

  const filterJob = useMemo(
    () =>
      allAdminJobs.filter((job) => {
        if (!searchJobByText) {
          return true;
        }
        const query = searchJobByText.toLowerCase();
        return (
          job?.title?.toLowerCase().includes(query) ||
          job?.company?.name?.toLowerCase().includes(query)
        );
      }),
    [allAdminJobs, searchJobByText]
  );

  if (filterJob.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
          {allAdminJobs.length === 0 ? (
            <BriefcaseBusiness className="size-6" aria-hidden="true" />
          ) : (
            <SearchX className="size-6" aria-hidden="true" />
          )}
        </span>

        {allAdminJobs.length === 0 ? (
          <>
            <h2 className="mt-4 font-heading text-lg font-semibold">
              You haven't posted a job yet
            </h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Post your first opening and candidates can start applying right
              away.
            </p>
            <Link
              to="/admin/job/create"
              className={buttonVariants({ className: "mt-6 min-h-11 px-6" })}
            >
              Post a job
            </Link>
          </>
        ) : (
          <>
            <h2 className="mt-4 font-heading text-lg font-semibold">
              No job matches “{searchJobByText}”
            </h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Check the spelling, or clear the filter to see all your jobs.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <p aria-live="polite" className="tabular mb-3 text-sm text-muted-foreground">
        {filterJob.length} {filterJob.length === 1 ? "job" : "jobs"}
      </p>

      <ul className="flex flex-col gap-3">
        {filterJob.map((job) => {
          const posted = formatDate(job?.createdAt);
          const applicantCount = Array.isArray(job?.applications)
            ? job.applications.length
            : null;

          return (
            <li
              key={job._id}
              className="flex flex-col gap-4 rounded-xl border bg-card p-4 transition duration-150 hover:border-primary/40 hover:shadow-lift sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">
                <CompanyLogo company={job?.company} className="size-12" />

                <div className="min-w-0">
                  <h2 className="truncate font-heading text-base font-semibold">
                    {job?.title}
                  </h2>
                  <p className="truncate text-sm text-muted-foreground">
                    {job?.company?.name}
                    {posted && ` · Posted ${posted}`}
                  </p>
                  {applicantCount !== null && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm">
                      <Users
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span className="tabular font-medium">
                        {applicantCount}
                      </span>
                      <span className="text-muted-foreground">
                        {applicantCount === 1 ? "applicant" : "applicants"}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  to={`/jobs/description/${job._id}`}
                  className={buttonVariants({
                    variant: "ghost",
                    className: "min-h-11 px-4",
                  })}
                >
                  View post
                </Link>
                <Link
                  to={`/admin/jobs/${job._id}/applicants`}
                  className={buttonVariants({
                    className: "min-h-11 gap-2 px-4",
                  })}
                >
                  <Eye className="size-4" aria-hidden="true" />
                  Applicants
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AdminJobsTable;