import React from "react";
import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import CompanyLogo from "./CompanyLogo";
import { timeAgo } from "@/lib/timeAgo";

const LatestJobsCards = ({ job }) => {
  const posted = timeAgo(job?.createdAt);
  const hasSalary =
    job?.salary !== undefined && job?.salary !== null && job?.salary !== "";

  return (
    <Link
      to={`/jobs/description/${job._id}`}
      className="group flex h-full flex-col gap-3 rounded-xl border bg-card p-4 transition duration-150 hover:border-primary/40 hover:shadow-lift sm:gap-4 sm:p-5"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <CompanyLogo company={job?.company} className="size-11 sm:size-12" />

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 break-words font-heading text-base font-semibold leading-snug transition-colors duration-150 group-hover:text-primary sm:text-lg">
            {job?.title}
          </h3>
          <p className="mt-0.5 line-clamp-2 break-words text-sm text-muted-foreground">
            {job?.company?.name}
            {job?.location && ` · ${job.location}`}
          </p>
        </div>
      </div>

      <p className="line-clamp-2 break-words text-sm leading-relaxed text-muted-foreground">
        {job?.description}
      </p>

      {(job?.jobType || job?.position) && (
        <div className="flex flex-wrap gap-2">
          {job?.jobType && <Badge variant="secondary">{job.jobType}</Badge>}
          {job?.position && (
            <Badge variant="outline">
              {job.position}{" "}
              {Number(job.position) === 1 ? "opening" : "openings"}
            </Badge>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <span className="tabular text-sm font-semibold">
          {hasSalary ? `₹${job.salary} LPA` : "Salary not disclosed"}
        </span>
        {posted && (
          <span className="text-xs text-muted-foreground">{posted}</span>
        )}
      </div>
    </Link>
  );
};

export default LatestJobsCards;