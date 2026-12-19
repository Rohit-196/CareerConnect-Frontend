import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";
import Job from "./Job";
import Navbar from "./shared/Navbar";
import Footer from "./Footer";
import { buttonVariants } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "../redux/jobSlice";
import useGetAllJobs from "./hooks/useGetAllJobs";

const Browse = () => {
  useGetAllJobs();
  const { allJobs, searchedQuery, searchJobByText } = useSelector(
    (store) => store.job,
  );
  const dispatch = useDispatch();
  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, []);

  const searchLabel = searchedQuery || searchJobByText?.trim();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main" className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
          <h1 className="text-h1">Search results</h1>
          <p
            aria-live="polite"
            className="tabular mt-1 text-sm text-muted-foreground"
          >
            {allJobs.length} {allJobs.length === 1 ? "job" : "jobs"}
            {searchLabel ? ` for “${searchLabel}”` : ""}
          </p>

          {allJobs.length > 0 ? (
            <ul className="mt-8 flex flex-col gap-3">
              {allJobs.map((job) => (
                <li key={job._id}>
                  <Job job={job} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
                <SearchX className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-semibold">
                No jobs matched your search
              </h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try a shorter keyword, or look through all openings and use the
                filters.
              </p>
              <Link
                to="/jobs"
                className={buttonVariants({ className: "mt-6 min-h-11 px-6" })}
              >
                Browse all jobs
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Browse;
