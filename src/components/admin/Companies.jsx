import React, { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import PageShell from "../PageShell";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "../hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "../../redux/companySlice";

const Companies = () => {
  useGetAllCompanies();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input]);

  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-h1">Companies</h1>
            <p className="mt-2 text-muted-foreground">
              The companies you hire for. Every job you post belongs to one.
            </p>
          </div>

          <Button
            onClick={() => navigate("/admin/companies/create")}
            className="min-h-11 gap-2 px-5"
          >
            <Plus className="size-4" aria-hidden="true" />
            New company
          </Button>
        </div>

        <div className="relative mt-8 max-w-sm">
          <label htmlFor="company-filter" className="sr-only">
            Filter companies by name
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="company-filter"
            type="search"
            value={input}
            placeholder="Filter by name"
            autoComplete="off"
            onChange={(e) => setInput(e.target.value)}
            className="h-11 pl-10"
          />
        </div>

        <div className="mt-4">
          <CompaniesTable />
        </div>
      </section>
    </PageShell>
  );
};

export default Companies;