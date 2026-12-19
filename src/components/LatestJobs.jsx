import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import LatestJobsCards from "./LatestJobsCards";
import { useSelector } from "react-redux";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);

  return (
    <section aria-labelledby="latest-jobs-heading">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="latest-jobs-heading" className="text-h1">
              Latest job openings
            </h2>
            <p className="mt-2 text-muted-foreground">
              The newest roles posted by recruiters.
            </p>
          </div>

          <Link
            to="/jobs"
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
          >
            View all jobs
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {allJobs.length > 0 ? (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {allJobs.slice(0, 6).map((job) => (
              <li key={job._id}>
                <LatestJobsCards job={job} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
              <BriefcaseBusiness className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-semibold">
              No openings to show yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              New jobs appear here as soon as recruiters post them. Check back
              soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestJobs;
