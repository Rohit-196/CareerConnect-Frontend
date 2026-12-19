import { useEffect, useState } from "react";
import {
  MapPin,
  BriefcaseBusiness,
  Users,
  UserPlus,
  CalendarDays,
  Clock,
  ArrowLeft,
  Check,
  ExternalLink,
  LoaderCircle,
  SearchX,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button, buttonVariants } from "./ui/button";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import {
  APPLICATION_API_END_POINT,
  JOB_API_END_POINT,
} from "./utils/constant";

import { setSingleJob } from "../redux/jobSlice";
import { toast } from "sonner";

import Navbar from "./shared/Navbar";
import Footer from "./Footer";
import CompanyLogo from "./CompanyLogo";
import SkeletonBlock from "./SkeletonBlock";
import { timeAgo } from "@/lib/timeAgo";

const PageShell = ({ children, className = "" }) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main id="main" className={`flex-1 ${className}`}>
      {children}
    </main>
    <Footer />
  </div>
);

const formatSalary = (salary) =>
  salary === undefined || salary === null || salary === ""
    ? "Not disclosed"
    : `₹${salary} LPA`;

const formatExperience = (level) => {
  if (level === undefined || level === null || level === "")
    return "Not specified";
  if (Number(level) === 0) return "Fresher";
  return `${level} ${Number(level) === 1 ? "year" : "years"}`;
};

// Company websites are user-entered, so only link to real http(s) URLs.
const isSafeUrl = (url) => /^https?:\/\//i.test(url || "");

const JobDescription = () => {
  const { id: jobId } = useParams();

  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);

  const dispatch = useDispatch();

  const [isApplied, setIsApplied] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        setIsLoading(true);

        const res = await axios.get(
          `${JOB_API_END_POINT}/get/${jobId}`,
          { withCredentials: true }
        );

        if (res.data.success) {
          const job = res.data.job;

          dispatch(setSingleJob(job));

          setIsApplied(
            job?.applications?.some(
              (application) =>
                application.applicant?.toString() === user?._id?.toString()
            ) || false
          );
        }
      } catch (error) {
        console.error("Fetch Job Error:", error);

        toast.error(
          error.response?.data?.message || "Unable to load job details."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  const applyJobHandler = async () => {
    if (!user) {
      toast.error("Please login to apply for this job.");
      return;
    }

    if (user.role !== "student") {
      toast.error("Only students can apply for jobs.");
      return;
    }

    if (isApplied || isApplying) return;

    try {
      setIsApplying(true);

      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsApplied(true);

        const updatedJob = {
          ...singleJob,
          applications: [
            ...(singleJob?.applications || []),
            { applicant: user._id },
          ],
        };

        dispatch(setSingleJob(updatedJob));

        toast.success(res.data.message || "Application submitted successfully.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to apply for this job. Please try again."
      );
    } finally {
      setIsApplying(false);
    }
  };

  if (isLoading) {
    return (
      <PageShell>
        <div
          role="status"
          aria-label="Loading job details"
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="flex items-start gap-4 sm:gap-5">
            <SkeletonBlock className="size-14 shrink-0 sm:size-16" />
            <div className="flex-1 space-y-3">
              <SkeletonBlock className="h-8 w-3/4 max-w-md" />
              <SkeletonBlock className="h-4 w-1/2 max-w-xs" />
              <div className="flex gap-2 pt-2">
                <SkeletonBlock className="h-6 w-20" />
                <SkeletonBlock className="h-6 w-24" />
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_21rem] lg:gap-12">
            <div className="space-y-3">
              <SkeletonBlock className="h-6 w-40" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-2/3" />
            </div>
            <SkeletonBlock className="h-64 w-full rounded-xl" />
          </div>
          <span className="sr-only">Loading job details…</span>
        </div>
      </PageShell>
    );
  }

  if (!singleJob || singleJob._id !== jobId) {
    return (
      <PageShell>
        <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
            <SearchX className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-h2">This job isn't available</h1>
          <p className="mt-2 text-muted-foreground">
            It may have been removed, or the link may be incorrect.
          </p>
          <Link
            to="/jobs"
            className={buttonVariants({ className: "mt-6 min-h-11 px-6" })}
          >
            Browse all jobs
          </Link>
        </div>
      </PageShell>
    );
  }

  const formattedDate = singleJob.createdAt
    ? new Date(singleJob.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  const posted = timeAgo(singleJob.createdAt);
  const applicantCount = singleJob.applications?.length || 0;
  const requirements = Array.isArray(singleJob.requirements)
    ? singleJob.requirements.filter(Boolean)
    : [];
  const company = singleJob.company;

  const jobInfo = [
    {
      icon: MapPin,
      label: "Location",
      value: singleJob.location || "Not specified",
    },
    {
      icon: BriefcaseBusiness,
      label: "Experience",
      value: formatExperience(singleJob.experienceLevel),
    },
    {
      icon: Clock,
      label: "Job type",
      value: singleJob.jobType || "Not specified",
    },
    {
      icon: UserPlus,
      label: "Openings",
      value: singleJob.position ?? "Not specified",
    },
    {
      icon: Users,
      label: "Applicants",
      value: applicantCount,
    },
    {
      icon: CalendarDays,
      label: "Posted",
      value: formattedDate,
    },
  ];

  const renderApplyButton = (className = "") => {
    if (!user) {
      return (
        <Link
          to="/login"
          className={buttonVariants({
            size: "lg",
            className: `min-h-11 ${className}`,
          })}
        >
          Log in to apply
        </Link>
      );
    }

    return (
      <Button
        size="lg"
        variant={isApplied ? "secondary" : "default"}
        onClick={applyJobHandler}
        disabled={isApplied || isApplying || user.role !== "student"}
        className={`min-h-11 ${className}`}
      >
        {isApplying ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Applying…
          </>
        ) : isApplied ? (
          <>
            <Check className="size-4" aria-hidden="true" />
            Already applied
          </>
        ) : user.role !== "student" ? (
          "Students only"
        ) : (
          "Apply now"
        )}
      </Button>
    );
  };

  return (
    <PageShell className="pb-24 lg:pb-0">
      {/* Job header */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-8 lg:px-8">
          <Link
            to="/jobs"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All jobs
          </Link>

          <div className="mt-2 flex items-start gap-4 sm:gap-5">
            <CompanyLogo
              company={company}
              className="size-14 text-xl sm:size-16 sm:text-2xl"
            />

            <div className="min-w-0">
              <h1 className="break-words text-h1">{singleJob.title}</h1>

              <p className="mt-1 text-muted-foreground">
                {company?.name || "Company"}
                {singleJob.location && ` · ${singleJob.location}`}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {singleJob.jobType && (
                  <Badge variant="secondary">{singleJob.jobType}</Badge>
                )}
                {singleJob.position && (
                  <Badge variant="outline">
                    {singleJob.position}{" "}
                    {Number(singleJob.position) === 1 ? "opening" : "openings"}
                  </Badge>
                )}
                {posted && (
                  <span className="text-sm text-muted-foreground">
                    Posted {posted.toLowerCase()}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_21rem] lg:gap-12 lg:px-8 lg:py-10">
        <div className="min-w-0 space-y-8">
          <section aria-labelledby="about-role">
            <h2 id="about-role" className="text-h3">
              About this role
            </h2>
            <p className="mt-3 whitespace-pre-line break-words leading-7 text-muted-foreground">
              {singleJob.description || "No description available."}
            </p>
          </section>

          {requirements.length > 0 && (
            <section aria-labelledby="requirements">
              <h2 id="requirements" className="text-h3">
                Requirements
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
                {requirements.map((item) => (
                  <li key={item} className="break-words leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">Salary</p>
            <p className="tabular mt-0.5 text-2xl font-semibold">
              {formatSalary(singleJob.salary)}
            </p>

            <div className="mt-4 hidden lg:block">
              {renderApplyButton("w-full")}
            </div>

            <dl className="mt-5 divide-y border-t lg:mt-5">
              {jobInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Icon className="size-4" aria-hidden="true" />
                      {item.label}
                    </dt>
                    <dd className="break-words text-right font-medium">
                      {item.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center gap-3">
              <CompanyLogo company={company} className="size-10" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Hiring company</p>
                <h2 className="truncate font-heading font-semibold">
                  {company?.name || "Company"}
                </h2>
              </div>
            </div>

            {company?.description && (
              <p className="mt-3 line-clamp-4 break-words text-sm leading-relaxed text-muted-foreground">
                {company.description}
              </p>
            )}

            {isSafeUrl(company?.website) && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
              >
                Visit website
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </aside>
      </div>

      {/* Sticky apply bar (phones and tablets) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-4">
          <div className="shrink-0">
            <p className="text-xs text-muted-foreground">Salary</p>
            <p className="tabular text-sm font-semibold">
              {formatSalary(singleJob.salary)}
            </p>
          </div>
          <div className="flex-1">{renderApplyButton("w-full")}</div>
        </div>
      </div>
    </PageShell>
  );
};

export default JobDescription;