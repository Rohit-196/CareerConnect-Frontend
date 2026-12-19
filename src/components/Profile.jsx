import { useState } from "react";
import { Link } from "react-router-dom";

import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Button, buttonVariants } from "./ui/button";
import { Badge } from "./ui/badge";
import PageShell from "./PageShell";

import {
  Mail,
  Phone,
  Pen,
  FileText,
  Download,
  ExternalLink,
  Check,
  Plus,
  ArrowRight,
} from "lucide-react";

import UpdateDialog from "./UpdateDialog";

import { useSelector } from "react-redux";
import { USER_API_END_POINT } from "./utils/constant";

const SectionCard = ({ title, children }) => (
  <section className="rounded-xl border bg-card p-6">
    <h2 className="font-heading text-lg font-semibold">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

const Profile = () => {
  const [open, setOpen] = useState(false);

  const { user } = useSelector((store) => store.auth);

  const skills = user?.profile?.skills || [];
  const resume = user?.profile?.resume;
  const resumeName = user?.profile?.resumeOriginalName;

  const initials = user?.fullname
    ? user.fullname
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  // Profile completion calculation (items with an `action` can be fixed from the dialog)
  const completionItems = [
    { done: Boolean(user?.fullname) },
    { done: Boolean(user?.email) },
    { done: Boolean(user?.phoneNumber), action: "Add phone number" },
    { done: Boolean(user?.profile?.bio?.trim()), action: "Write a short bio" },
    { done: skills.length > 0, action: "Add your skills" },
    { done: Boolean(resume), action: "Upload your resume" },
    { done: Boolean(user?.profile?.profilePhoto), action: "Add a profile photo" },
  ];

  const completedItems = completionItems.filter((item) => item.done).length;

  const profileCompletion = Math.round(
    (completedItems / completionItems.length) * 100
  );

  const nextSteps = completionItems.filter((item) => !item.done && item.action);

  return (
    <PageShell>
      {/* Header */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 sm:gap-5">
              <Avatar className="size-20 sm:size-24">
                <AvatarImage
                  src={user?.profile?.profilePhoto || undefined}
                  alt={user?.fullname || "User"}
                />
                <AvatarFallback className="bg-accent font-heading text-2xl font-semibold text-accent-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h1 className="break-words text-h1">
                  {user?.fullname || "Your name"}
                </h1>
                <p className="mt-1 capitalize text-muted-foreground">
                  {user?.role === "student" ? "Job seeker" : user?.role || "Member"}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => setOpen(true)}
              className="min-h-11 gap-2 px-5"
            >
              <Pen className="size-4" aria-hidden="true" />
              Edit profile
            </Button>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_20rem] lg:items-start lg:px-8">
        <div className="min-w-0 space-y-6">
          {/* Completion */}
          <section className="rounded-xl border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-lg font-semibold">
                  {profileCompletion === 100
                    ? "Your profile is complete"
                    : `Your profile is ${profileCompletion}% complete`}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  A complete profile makes it easier for recruiters to
                  evaluate your application.
                </p>
              </div>

              <p className="tabular text-2xl font-semibold text-primary">
                {profileCompletion}%
              </p>
            </div>

            <div
              role="progressbar"
              aria-label="Profile completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={profileCompletion}
              className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            {nextSteps.length > 0 ? (
              <div className="mt-5">
                <p className="text-sm text-muted-foreground">
                  <span className="tabular">{completedItems}</span> of{" "}
                  <span className="tabular">{completionItems.length}</span>{" "}
                  steps done. Next:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {nextSteps.map((step) => (
                    <Button
                      key={step.action}
                      variant="outline"
                      onClick={() => setOpen(true)}
                      className="min-h-11 gap-1.5 rounded-full"
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      {step.action}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-success">
                <Check className="size-4" aria-hidden="true" />
                Everything is filled in.
              </p>
            )}
          </section>

          {/* About */}
          <SectionCard title="About me">
            {user?.profile?.bio ? (
              <p className="whitespace-pre-wrap break-words leading-7 text-muted-foreground">
                {user.profile.bio}
              </p>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground">
                  You haven't added a bio yet. Two or three lines about what
                  you're good at and what you're looking for is enough.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setOpen(true)}
                  className="mt-4 min-h-11"
                >
                  Add bio
                </Button>
              </div>
            )}
          </SectionCard>

          {/* Skills */}
          <SectionCard title="Skills">
            {skills.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <li key={`${skill}-${index}`}>
                    <Badge variant="secondary" className="px-3 py-1.5 text-sm">
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground">
                  No skills added yet. List the tools and technologies you
                  work with.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setOpen(true)}
                  className="mt-4 min-h-11"
                >
                  Add skills
                </Button>
              </div>
            )}
          </SectionCard>

          {/* Resume */}
          <SectionCard title="Resume">
            {resume ? (
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                    <FileText className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {resumeName || "My Resume.pdf"}
                    </p>
                    <p className="text-xs text-muted-foreground">PDF document</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={`${USER_API_END_POINT}/resume`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      className: "min-h-11 gap-2 sm:flex-1",
                    })}
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    View resume
                  </a>
                  <a
                    href={`${USER_API_END_POINT}/resume?download=true`}
                    className={buttonVariants({
                      variant: "outline",
                      className: "min-h-11 gap-2 sm:flex-1",
                    })}
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground">
                  No resume uploaded. Recruiters can review your profile much
                  faster with one attached.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setOpen(true)}
                  className="mt-4 min-h-11"
                >
                  Upload resume
                </Button>
              </div>
            )}
          </SectionCard>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <SectionCard title="Contact">
            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">Email</dt>
                  <dd className="mt-0.5 break-all font-medium">
                    {user?.email || "Not provided"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-muted-foreground">Phone</dt>
                  <dd className="tabular mt-0.5 font-medium">
                    {user?.phoneNumber || "Not provided"}
                  </dd>
                </div>
              </div>
            </dl>
          </SectionCard>

          <SectionCard title="Applications">
            <p className="text-sm text-muted-foreground">
              See every job you've applied to and whether it's pending,
              accepted or rejected.
            </p>
            <Link
              to="/applied-jobs"
              className={buttonVariants({
                variant: "outline",
                className: "mt-4 min-h-11 w-full gap-2",
              })}
            >
              View applied jobs
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </SectionCard>
        </aside>
      </div>

      <UpdateDialog open={open} setOpen={setOpen} />
    </PageShell>
  );
};

export default Profile;