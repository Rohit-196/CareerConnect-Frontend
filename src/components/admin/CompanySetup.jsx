import React, { useEffect, useState } from "react";
import PageShell from "../PageShell";
import CompanyLogo from "../CompanyLogo";
import TextField from "@/components/Auth/TextField";
import TextareaField from "@/components/Auth/TextareaField";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import useGetCompanyById from "../hooks/useGetCompanyById";

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  const { singleCompany } = useSelector((store) => store.company);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [logoPreview, setLogoPreview] = useState(null);
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput((prev) => ({ ...prev, file }));

    if (logoPreview) URL.revokeObjectURL(logoPreview);
    setLogoPreview(file ? URL.createObjectURL(file) : null);
  };

  const validate = () => {
    const next = {};
    const website = input.website.trim();

    if (!input.name.trim()) next.name = "Enter your company name.";

    if (website && !/^https?:\/\/\S+$/i.test(website))
      next.website =
        "Start with http:// or https://, like https://example.com.";

    return next;
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = [
      ["name", "company-name"],
      ["website", "company-website"],
    ].find(([field]) => nextErrors[field]);

    if (firstInvalid) {
      document.getElementById(firstInvalid[1])?.focus();
      return;
    }

    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setLoading(true);
      const res = await axios.put(
        `${COMPANY_API_END_POINT}/update/${params.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(
        error.response?.data?.message ||
          "Unable to update the company. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInput({
      name: singleCompany?.name || "",
      description: singleCompany?.description || "",
      website: singleCompany?.website || "",
      location: singleCompany?.location || "",
      file: singleCompany?.file || "",
    });
  }, [singleCompany]);

  const hasLogo = Boolean(logoPreview || singleCompany?.logo);

  return (
    <PageShell>
      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 md:py-12">
        <Link
          to="/admin/companies"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All companies
        </Link>

        <h1 className="mt-2 text-h1">Company details</h1>
        <p className="mt-2 text-muted-foreground">
          This is what candidates see on your job posts.
        </p>

        <form onSubmit={submitHandler} noValidate className="mt-8 space-y-6">
          {/* Logo */}
          <div>
            <Label htmlFor="company-logo">Logo</Label>

            <label className="mt-2 block cursor-pointer">
              <input
                id="company-logo"
                type="file"
                name="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="peer sr-only"
              />
              <span className="flex items-center gap-4 rounded-lg border border-dashed bg-card p-4 transition-colors duration-150 hover:border-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Selected company logo"
                    className="size-16 shrink-0 rounded-lg border object-cover"
                  />
                ) : (
                  <CompanyLogo
                    company={singleCompany}
                    className="size-16 text-2xl"
                  />
                )}

                <span>
                  <span className="block text-sm font-medium">
                    {hasLogo ? "Change logo" : "Upload a logo"}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    PNG, JPG or WebP. Square images look best.
                  </span>
                </span>
              </span>
            </label>
          </div>

          <TextField
            id="company-name"
            name="name"
            label="Company name"
            autoComplete="organization"
            value={input.name}
            onChange={changeEventHandler}
            error={errors.name}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              id="company-website"
              name="website"
              label="Website"
              type="url"
              inputMode="url"
              placeholder="https://example.com"
              value={input.website}
              onChange={changeEventHandler}
              error={errors.website}
            />

            <TextField
              id="company-location"
              name="location"
              label="Location"
              placeholder="e.g. Pune, Maharashtra"
              value={input.location}
              onChange={changeEventHandler}
            />
          </div>

          <TextareaField
            id="company-description"
            name="description"
            label="About the company"
            rows={5}
            placeholder="What the company does, how big the team is, what it's like to work there"
            value={input.description}
            onChange={changeEventHandler}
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
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </section>
    </PageShell>
  );
};

export default CompanySetup;