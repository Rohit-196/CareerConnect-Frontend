import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Building2, Pencil } from "lucide-react";
import { buttonVariants } from "../ui/button";
import CompanyLogo from "../CompanyLogo";
import { useSelector } from "react-redux";

const formatDate = (date) => {
  const parsed = new Date(date);
  if (!date || Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const CompaniesTable = () => {
  const { companies = [], searchCompanyByText } = useSelector(
    (store) => store.company
  );

  const filterCompany = useMemo(
    () =>
      companies.filter((company) => {
        if (!searchCompanyByText) {
          return true;
        }
        return company?.name
          ?.toLowerCase()
          .includes(searchCompanyByText.toLowerCase());
      }),
    [companies, searchCompanyByText]
  );

  if (filterCompany.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
          <Building2 className="size-6" aria-hidden="true" />
        </span>

        {companies.length === 0 ? (
          <>
            <h2 className="mt-4 font-heading text-lg font-semibold">
              You haven't added a company yet
            </h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Add your company first. You need one before you can post a job.
            </p>
            <Link
              to="/admin/companies/create"
              className={buttonVariants({ className: "mt-6 min-h-11 px-6" })}
            >
              Add a company
            </Link>
          </>
        ) : (
          <>
            <h2 className="mt-4 font-heading text-lg font-semibold">
              No company matches “{searchCompanyByText}”
            </h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Check the spelling, or clear the filter to see all your companies.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <p aria-live="polite" className="tabular mb-3 text-sm text-muted-foreground">
        {filterCompany.length}{" "}
        {filterCompany.length === 1 ? "company" : "companies"}
      </p>

      <ul className="flex flex-col gap-3">
        {filterCompany.map((company) => {
          const added = formatDate(company?.createdAt);

          return (
            <li
              key={company._id}
              className="flex items-center gap-4 rounded-xl border bg-card p-4 transition duration-150 hover:border-primary/40 hover:shadow-lift sm:p-5"
            >
              <CompanyLogo company={company} className="size-12" />

              <div className="min-w-0 flex-1">
                <h2 className="truncate font-heading text-base font-semibold">
                  {company.name}
                </h2>
                {added && (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Added {added}
                  </p>
                )}
              </div>

              <Link
                to={`/admin/companies/${company._id}`}
                aria-label={`Edit ${company.name}`}
                className={buttonVariants({
                  variant: "outline",
                  className: "min-h-11 shrink-0 gap-2 px-4",
                })}
              >
                <Pencil className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Edit</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CompaniesTable;