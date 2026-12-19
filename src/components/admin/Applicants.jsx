import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import ApplicantsTable from "./ApplicantsTable";
import PageShell from "../PageShell";
import SkeletonBlock from "../SkeletonBlock";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { APPLICATION_API_END_POINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "../../redux/applicationSlice";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.applicants);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
          {
            withCredentials: true,
          }
        );
        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));
        }
      } catch (error) {
        console.log(error.message);
        toast.error(
          error.response?.data?.message || "Unable to load applicants."
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchAllApplicants();
  }, []);

  const count = applicants?.applications?.length ?? 0;

  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <Link
          to="/admin/jobs"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Your jobs
        </Link>

        <h1 className="mt-2 text-h1">Applicants</h1>
        <p aria-live="polite" className="mt-2 text-muted-foreground">
          {isLoading ? (
            "Loading applicants…"
          ) : (
            <>
              <span className="tabular font-medium text-foreground">
                {count}
              </span>{" "}
              {count === 1 ? "person has" : "people have"} applied
              {applicants?.title ? ` for ${applicants.title}` : ""}.
            </>
          )}
        </p>

        <div className="mt-8">
          {isLoading ? (
            <div role="status" aria-label="Loading applicants" className="space-y-3">
              {[0, 1, 2].map((item) => (
                <SkeletonBlock key={item} className="h-24 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <ApplicantsTable />
          )}
        </div>
      </section>
    </PageShell>
  );
};

export default Applicants;