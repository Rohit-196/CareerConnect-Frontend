import PageShell from "../PageShell";
import TextField from "@/components/Auth/TextField";
import TextareaField from "@/components/Auth/TextareaField";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { JOB_API_END_POINT } from "../utils/constant";
import { toast } from "sonner";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Freelance"];

const isNumber = (value) => value !== "" && !Number.isNaN(Number(value));

const FormSection = ({ title, children }) => (
  <section className="border-t pt-6">
    <h2 className="font-heading text-lg font-semibold">{title}</h2>
    <div className="mt-5 space-y-6">{children}</div>
  </section>
);

const PostAdminJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: "",
    companyID: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const { companies = [] } = useSelector((store) => store.company);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};

    if (!input.title.trim()) next.title = "Enter the job title.";
    if (!input.companyID) next.companyID = "Select the company that is hiring.";
    if (!input.location.trim()) next.location = "Enter the job location.";
    if (!input.jobType.trim()) next.jobType = "Enter the job type.";
    if (!input.description.trim())
      next.description = "Describe the role in a few lines.";

    if (!isNumber(input.salary) || Number(input.salary) < 0)
      next.salary = "Enter the salary as a number, in LPA.";
    if (!isNumber(input.experience) || Number(input.experience) < 0)
      next.experience = "Enter years of experience. Use 0 for freshers.";
    if (!isNumber(input.position) || Number(input.position) < 1)
      next.position = "Enter at least 1 opening.";

    return next;
  };

  const FIELD_IDS = [
    ["title", "job-title"],
    ["companyID", "job-company"],
    ["location", "job-location"],
    ["jobType", "job-type"],
    ["description", "job-description"],
    ["salary", "job-salary"],
    ["experience", "job-experience"],
    ["position", "job-openings"],
  ];

  const submitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = FIELD_IDS.find(([field]) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid[1])?.focus();
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(
        error.response?.data?.message ||
          "Unable to post this job. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 md:py-12">
        <Link
          to="/admin/jobs"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Your jobs
        </Link>

        <h1 className="mt-2 text-h1">Post a job</h1>
        <p className="mt-2 text-muted-foreground">
          The clearer the details, the better the applicants you'll get.
        </p>

        {companies.length === 0 && (
          <div className="mt-6 rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-warning">
            You need a company before you can post a job.{" "}
            <Link
              to="/admin/companies/create"
              className="font-medium underline underline-offset-4"
            >
              Add a company
            </Link>
          </div>
        )}

        <form onSubmit={submitHandler} noValidate className="mt-8 space-y-8">
          <FormSection title="Basics">
            <TextField
              id="job-title"
              name="title"
              label="Job title"
              placeholder="e.g. Frontend Developer"
              value={input.title}
              onChange={changeEventHandler}
              error={errors.title}
            />

            <div>
              <Label htmlFor="job-company">Company</Label>
              <select
                id="job-company"
                name="companyID"
                value={input.companyID}
                onChange={changeEventHandler}
                disabled={companies.length === 0}
                aria-invalid={errors.companyID ? true : undefined}
                aria-describedby={errors.companyID ? "job-company-error" : undefined}
                className="mt-2 h-11 w-full rounded-lg border border-input bg-card px-2.5 text-base outline-none transition-colors duration-150 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive md:text-sm"
              >
                <option value="" disabled>
                  Select a company
                </option>
                {companies.map((company) => (
                  <option key={company?._id} value={company?._id}>
                    {company?.name}
                  </option>
                ))}
              </select>
              {errors.companyID && (
                <p
                  id="job-company-error"
                  className="mt-1.5 text-sm text-destructive"
                >
                  {errors.companyID}
                </p>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <TextField
                id="job-location"
                name="location"
                label="Location"
                placeholder="e.g. Pune, or Remote"
                value={input.location}
                onChange={changeEventHandler}
                error={errors.location}
              />

              <div>
                <TextField
                  id="job-type"
                  name="jobType"
                  label="Job type"
                  list="job-type-options"
                  placeholder="e.g. Full-time"
                  autoComplete="off"
                  value={input.jobType}
                  onChange={changeEventHandler}
                  error={errors.jobType}
                />
                <datalist id="job-type-options">
                  {JOB_TYPES.map((type) => (
                    <option key={type} value={type} />
                  ))}
                </datalist>
              </div>
            </div>
          </FormSection>

          <FormSection title="Role details">
            <TextareaField
              id="job-description"
              name="description"
              label="Description"
              rows={6}
              placeholder="What the person will work on, and what a good first few months look like"
              value={input.description}
              onChange={changeEventHandler}
              error={errors.description}
            />

            <TextareaField
              id="job-requirements"
              name="requirements"
              label="Requirements"
              rows={3}
              placeholder="React.js, JavaScript, REST APIs"
              hint="Separate each requirement with a comma."
              value={input.requirements}
              onChange={changeEventHandler}
            />
          </FormSection>

          <FormSection title="Pay and openings">
            <div className="grid gap-6 sm:grid-cols-3">
              <TextField
                id="job-salary"
                name="salary"
                label="Salary (LPA)"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="e.g. 6"
                hint="In lakhs per annum."
                value={input.salary}
                onChange={changeEventHandler}
                error={errors.salary}
              />

              <TextField
                id="job-experience"
                name="experience"
                label="Experience (years)"
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="e.g. 2"
                hint="Enter 0 for freshers."
                value={input.experience}
                onChange={changeEventHandler}
                error={errors.experience}
              />

              <TextField
                id="job-openings"
                name="position"
                label="Openings"
                type="number"
                inputMode="numeric"
                min="1"
                placeholder="e.g. 3"
                value={input.position}
                onChange={changeEventHandler}
                error={errors.position}
              />
            </div>
          </FormSection>

          <div className="flex flex-col-reverse gap-2 border-t pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/admin/jobs")}
              disabled={loading}
              className="min-h-11 px-6"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="min-h-11 px-6">
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Posting…
                </>
              ) : (
                "Post job"
              )}
            </Button>
          </div>
        </form>
      </section>
    </PageShell>
  );
};

export default PostAdminJob;