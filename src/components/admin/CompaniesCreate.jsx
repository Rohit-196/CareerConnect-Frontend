import React, { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import PageShell from "../PageShell";
import TextField from "@/components/Auth/TextField";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "../../redux/companySlice";

const CompaniesCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const registerNewCompany = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!companyName.trim()) {
      setError("Enter your company name.");
      document.getElementById("company-name")?.focus();
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        { companyName: companyName.trim() },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(
        error.response?.data?.message ||
          "Unable to add this company. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-xl px-4 py-8 sm:px-6 md:py-12">
        <Link
          to="/admin/companies"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All companies
        </Link>

        <p className="mt-4 text-sm font-medium text-primary">Step 1 of 2</p>
        <h1 className="mt-1 text-h1">Name your company</h1>
        <p className="mt-2 text-muted-foreground">
          Start with the name. You'll add the logo and other details on the
          next step.
        </p>

        <form
          onSubmit={registerNewCompany}
          noValidate
          className="mt-8 space-y-6"
        >
          <TextField
            id="company-name"
            label="Company name"
            placeholder="e.g. Infosys, Razorpay, Zoho"
            autoComplete="organization"
            value={companyName}
            onChange={(e) => {
              setCompanyName(e.target.value);
              setError("");
            }}
            error={error}
          />

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/admin/companies")}
              disabled={loading}
              className="min-h-11 px-6"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="min-h-11 px-6">
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Creating…
                </>
              ) : (
                "Continue"
              )}
            </Button>
          </div>
        </form>
      </section>
    </PageShell>
  );
};

export default CompaniesCreate;