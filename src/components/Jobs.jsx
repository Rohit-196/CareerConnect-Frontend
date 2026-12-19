import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { SearchX, SlidersHorizontal } from "lucide-react";
import Navbar from "./shared/Navbar";
import Footer from "./Footer";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { Button } from "./ui/button";

const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "newest", label: "Newest first" },
  { value: "salary-desc", label: "Salary: high to low" },
  { value: "salary-asc", label: "Salary: low to high" },
];

const sortJobs = (jobs, sortBy) => {
  const list = [...jobs];
  const salary = (job) => Number(job.salary) || 0;
  const created = (job) => new Date(job.createdAt).getTime() || 0;

  if (sortBy === "newest") return list.sort((a, b) => created(b) - created(a));
  if (sortBy === "salary-desc") return list.sort((a, b) => salary(b) - salary(a));
  if (sortBy === "salary-asc") return list.sort((a, b) => salary(a) - salary(b));
  return list;
};

const Jobs = () => {
  const { allJobs = [], searchedQuery, searchJobByText } =
    useSelector((store) => store.job);

  const [sortBy, setSortBy] = useState("default");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showFilters, setShowFilters] = useState(false);

  const filterJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const searchText = searchJobByText?.toLowerCase().trim() || "";
      const filterValue = searchedQuery?.toLowerCase().trim() || "";

      const matchesSearch =
        !searchText ||
        job.title?.toLowerCase().includes(searchText) ||
        job.description?.toLowerCase().includes(searchText) ||
        job.location?.toLowerCase().includes(searchText) ||
        job.company?.name?.toLowerCase().includes(searchText);

      let matchesFilter = true;

      if (filterValue) {
        if (
          ["pune", "mumbai", "nashik", "indore", "ahmedabad", "surat"].includes(
            filterValue
          )
        ) {
          matchesFilter = job.location?.toLowerCase().includes(filterValue);
        } else if (filterValue.includes("lpa")) {
          const salary = Number(job.salary);
          const [min, max] = filterValue
            .replace("lpa", "")
            .split("-")
            .map(Number);

          matchesFilter = filterValue.includes("+")
            ? salary >= 10
            : salary >= min && salary <= max;
        } else {
          matchesFilter =
            job.title?.toLowerCase().includes(filterValue) ||
            job.description?.toLowerCase().includes(filterValue);
        }
      }

      return matchesSearch && matchesFilter;
    });
  }, [allJobs, searchedQuery, searchJobByText]);

  const sortedJobs = useMemo(
    () => sortJobs(filterJobs, sortBy),
    [filterJobs, sortBy]
  );

  // Start from the first page again whenever the results change.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchedQuery, searchJobByText, sortBy]);

  const visibleJobs = sortedJobs.slice(0, visibleCount);
  const remaining = sortedJobs.length - visibleJobs.length;
  const searchLabel = searchJobByText?.trim();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main" className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-h1">Jobs</h1>
              <p
                aria-live="polite"
                className="tabular mt-1 text-sm text-muted-foreground"
              >
                {sortedJobs.length} {sortedJobs.length === 1 ? "job" : "jobs"}{" "}
                found{searchLabel ? ` for “${searchLabel}”` : ""}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="h-11 gap-2 lg:hidden"
                aria-expanded={showFilters}
                aria-controls="job-filters"
                onClick={() => setShowFilters((prev) => !prev)}
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                Filters
              </Button>

              <label htmlFor="job-sort" className="sr-only">
                Sort jobs
              </label>
              <select
                id="job-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-11 rounded-lg border bg-card px-3 text-sm outline-none transition-colors duration-150 hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring/40 lg:h-10"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[17rem_1fr] lg:items-start">
            <aside
              id="job-filters"
              aria-label="Job filters"
              className={`${showFilters ? "block" : "hidden"} lg:sticky lg:top-24 lg:block`}
            >
              <FilterCard />
            </aside>

            <div>
              {visibleJobs.length > 0 ? (
                <>
                  <ul className="flex flex-col gap-3">
                    {visibleJobs.map((job) => (
                      <li key={job._id}>
                        <Job job={job} />
                      </li>
                    ))}
                  </ul>

                  {remaining > 0 && (
                    <div className="mt-6 flex justify-center">
                      <Button
                        variant="outline"
                        className="h-11 px-6"
                        onClick={() =>
                          setVisibleCount((count) => count + PAGE_SIZE)
                        }
                      >
                        Show more jobs ({remaining} left)
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
                  <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
                    <SearchX className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-heading text-lg font-semibold">
                    No jobs match this search
                  </h2>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    Try a shorter keyword, or change the filters on the{" "}
                    {showFilters ? "panel above" : "side"}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Jobs;