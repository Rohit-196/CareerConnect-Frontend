import React, { useState } from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchJobByText } from "../redux/jobSlice";

const steps = [
  {
    title: "Search",
    text: "Look up openings by job title, skill or keyword.",
  },
  {
    title: "Apply",
    text: "Apply with the profile you've already built.",
  },
  {
    title: "Track",
    text: "Follow every application from your Applied jobs page.",
  },
];

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchJobByText(query.trim()));
    navigate("/browse");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    searchJobHandler();
  };

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-medium text-primary">
            Job search for freshers and experienced professionals
          </p>

          <h1 className="mt-4 text-display">
            Find the job that fits.{" "}
            <span className="underline decoration-highlight decoration-4 underline-offset-8">
              Apply in minutes.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Search by job title, skill or keyword. Apply with your saved
            profile and follow each application's status in one place.
          </p>

          <form
            onSubmit={onSubmit}
            role="search"
            className="mt-8 flex max-w-2xl flex-col gap-2 rounded-xl border bg-card p-2 shadow-lift transition-shadow duration-150 focus-within:ring-2 focus-within:ring-ring/40 sm:flex-row"
          >
            <label htmlFor="hero-search" className="sr-only">
              Search jobs by title, skill or keyword
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="hero-search"
                type="search"
                name="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, skill or keyword"
                autoComplete="off"
                enterKeyHint="search"
                className="h-12 w-full rounded-lg bg-transparent pl-11 pr-3 text-base outline-none placeholder:text-muted-foreground"
              />
            </div>
            <Button type="submit" className="h-12 px-6 text-base">
              Search jobs
            </Button>
          </form>
        </div>

        {/* How it works */}
        <div className="hidden rounded-xl border bg-card p-8 lg:block">
          <h2 className="font-heading text-lg font-semibold">How it works</h2>
          <ol className="mt-6 flex flex-col gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="tabular grid size-8 shrink-0 place-items-center rounded-full bg-highlight text-sm font-medium text-highlight-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-heading font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;