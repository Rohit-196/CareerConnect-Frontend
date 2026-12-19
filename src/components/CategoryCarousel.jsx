import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { setSearchedQuery } from "../redux/jobSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section aria-labelledby="roles-heading" className="border-b">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <h2 id="roles-heading" className="text-h2">
            Browse by role
          </h2>
          <p className="mt-2 text-muted-foreground">
            Pick a role to see the openings that match it.
          </p>
        </div>

        <ul className="flex flex-wrap gap-3">
          {category.map((cat) => (
            <li key={cat}>
              <Button
                onClick={() => searchJobHandler(cat)}
                variant="outline"
                className="group h-11 gap-1.5 rounded-full bg-card px-5 text-sm font-medium transition-colors duration-150 hover:border-primary hover:text-primary"
              >
                {cat}
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CategoryCarousel;