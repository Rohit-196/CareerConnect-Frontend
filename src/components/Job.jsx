import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "./ui/badge";
import CompanyLogo from "./CompanyLogo";
import { timeAgo } from "@/lib/timeAgo";

const Job = ({ job }) => {
  const posted = timeAgo(job?.createdAt);
  const hasSalary = job?.salary !== undefined && job?.salary !== null && job?.salary !== "";

  return (
    <Link
      to={`/jobs/description/${job._id}`}
      className="group flex flex-col gap-4 rounded-xl border bg-card p-4 transition duration-150 hover:border-primary/40 hover:shadow-lift sm:flex-row sm:p-5"
    >
      <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
        <CompanyLogo
          company={job?.company}
          className="size-11 text-lg sm:size-14 sm:text-xl"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="break-words font-heading text-base font-semibold leading-snug transition-colors duration-150 group-hover:text-primary sm:text-lg">
              {job?.title || "Untitled job"}
            </h2>
            {posted === "Today" && (
              <span className="rounded-full bg-highlight px-2 py-0.5 text-xs font-medium text-highlight-foreground">
                New today
              </span>
            )}
          </div>

          <p className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
            <span className="break-words">{job?.company?.name || "Company"}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">
                {job?.location || "Location not specified"}
              </span>
            </span>
          </p>

          <p className="mt-3 line-clamp-2 break-words text-sm leading-relaxed text-muted-foreground">
            {job?.description || "No description available."}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {job?.jobType && <Badge variant="secondary">{job.jobType}</Badge>}
            {job?.position && (
              <Badge variant="outline">
                {job.position}{" "}
                {Number(job.position) === 1 ? "opening" : "openings"}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t pt-3 sm:min-w-36 sm:flex-col sm:items-end sm:justify-between sm:self-stretch sm:border-t-0 sm:pt-0">
        <div className="sm:text-right">
          <p className="tabular text-sm font-semibold sm:text-base">
            {hasSalary ? `₹${job.salary} LPA` : "Salary not disclosed"}
          </p>
          {posted && (
            <p className="mt-0.5 text-xs text-muted-foreground">{posted}</p>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          View details
          <ArrowRight
            className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};

export default Job;