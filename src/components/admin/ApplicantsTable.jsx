import React, { useState } from "react";
import { Check, FileText, Loader2, Mail, Phone, Users, X } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import StatusBadge from "../StatusBadge";
import { formatDate } from "@/lib/formatDate";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "../utils/constant";

// Resume links come from stored user data, so only link real http(s) URLs.
const isSafeUrl = (url) => /^https?:\/\//i.test(url || "");

const getInitials = (name) =>
  name
    ? name
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.applicants);

  // Shows a new status right away; the server stays the source of truth on reload.
  const [statusOverrides, setStatusOverrides] = useState({});
  const [updating, setUpdating] = useState(null);

  const statusHandler = async (status, id) => {
    try {
      setUpdating({ id, status });
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status },
      );
      if (res.data.success) {
        setStatusOverrides((prev) => ({ ...prev, [id]: status }));
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update the status. Please try again.",
      );
    } finally {
      setUpdating(null);
    }
  };

  const applications = applicants?.applications || [];

  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
          <Users className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-heading text-lg font-semibold">
          No one has applied yet
        </h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Applicants will show up here as soon as someone applies to this job.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {applications.map((candidate) => {
        const applicant = candidate?.applicant;
        const profile = applicant?.profile;
        const currentStatus = statusOverrides[candidate?._id] ?? candidate?.status;
        const current = currentStatus?.toLowerCase();
        const applied = formatDate(candidate?.createdAt);
        const isUpdating = updating?.id === candidate?._id;

        return (
          <li key={candidate?._id} className="rounded-xl border bg-card p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex min-w-0 gap-4">
                <Avatar className="size-12 shrink-0">
                  <AvatarImage
                    src={profile?.profilePhoto || undefined}
                    alt=""
                  />
                  <AvatarFallback className="bg-accent font-heading font-semibold text-accent-foreground">
                    {getInitials(applicant?.fullname)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h2 className="break-words font-heading text-base font-semibold">
                      {applicant?.fullname || "Unnamed applicant"}
                    </h2>
                    <StatusBadge status={currentStatus} />
                  </div>

                  <ul className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
                    {applicant?.email && (
                      <li className="flex items-center gap-2">
                        <Mail className="size-4 shrink-0" aria-hidden="true" />
                        <a
                          href={`mailto:${applicant.email}`}
                          className="break-all hover:text-foreground hover:underline"
                        >
                          {applicant.email}
                        </a>
                      </li>
                    )}
                    {applicant?.phoneNumber && (
                      <li className="flex items-center gap-2">
                        <Phone className="size-4 shrink-0" aria-hidden="true" />
                        <a
                          href={`tel:${applicant.phoneNumber}`}
                          className="tabular hover:text-foreground hover:underline"
                        >
                          {applicant.phoneNumber}
                        </a>
                      </li>
                    )}
                    <li className="flex items-center gap-2">
                      <FileText className="size-4 shrink-0" aria-hidden="true" />
                      {profile?.resumeOriginalName &&
                      isSafeUrl(profile?.resume) ? (
                        <a
                          href={profile.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-medium text-primary hover:underline hover:underline-offset-4"
                        >
                          {profile.resumeOriginalName}
                        </a>
                      ) : (
                        <span>No resume provided</span>
                      )}
                    </li>
                  </ul>

                  {applied && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Applied on {applied}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button
                  variant="outline"
                  onClick={() => statusHandler("Accepted", candidate?._id)}
                  disabled={isUpdating || current === "accepted"}
                  className="min-h-11 flex-1 gap-2 border-success/40 text-success hover:bg-success-soft hover:text-success lg:flex-none"
                >
                  {isUpdating && updating.status === "Accepted" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Check className="size-4" aria-hidden="true" />
                  )}
                  Accept
                </Button>
                <Button
                  variant="outline"
                  onClick={() => statusHandler("Rejected", candidate?._id)}
                  disabled={isUpdating || current === "rejected"}
                  className="min-h-11 flex-1 gap-2 border-destructive/40 text-destructive hover:bg-danger-soft hover:text-destructive lg:flex-none"
                >
                  {isUpdating && updating.status === "Rejected" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <X className="size-4" aria-hidden="true" />
                  )}
                  Reject
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ApplicantsTable;