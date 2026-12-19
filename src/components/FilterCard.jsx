import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery, setSearchJobByText } from "../redux/jobSlice";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

const filterData = [
  {
    filterType: "Location",
    array: ["Pune", "Mumbai", "Nashik", "Indore", "Ahmedabad", "Surat"],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "React.js Developer",
      "MERN Full stack Developer",
    ],
  },
  {
    filterType: "Salary",
    array: ["2-3LPA", "4-5LPA", "6-7LPA", "8-9LPA", "10+LPA"],
  },
];

// "2-3LPA" is the filter value; "2-3 LPA" is what people read.
const toLabel = (item) => item.replace(/LPA$/, " LPA");

const FilterCard = () => {
  const dispatch = useDispatch();
  const { searchedQuery, searchJobByText } = useSelector(
    (store) => store.job
  );

  const changeHandler = (value) => {
    dispatch(setSearchedQuery(value));
  };

  const clearAll = () => {
    dispatch(setSearchedQuery(""));
    dispatch(setSearchJobByText(""));
  };

  const hasActiveFilters = Boolean(searchedQuery || searchJobByText?.trim());

  return (
    <div className="rounded-xl border bg-card p-5 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
      <div className="flex min-h-11 items-center justify-between">
        <h2 className="font-heading text-lg font-semibold">Filters</h2>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="min-h-11 px-2 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
          >
            Clear all
          </button>
        )}
      </div>

      <RadioGroup value={searchedQuery || ""} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div
            key={data.filterType}
            className={index === 0 ? "mt-2" : "mt-4 border-t pt-4"}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {data.filterType}
            </h3>

            <div className="mt-2 flex flex-col gap-0.5">
              {data.array.map((item) => {
                const itemId = `${data.filterType}-${item}`;
                const selected = searchedQuery === item;

                return (
                  <div
                    key={itemId}
                    className={`flex min-h-11 items-center gap-3 rounded-md px-2 transition-colors duration-150 lg:min-h-9 ${
                      selected ? "bg-accent" : "hover:bg-muted"
                    }`}
                  >
                    <RadioGroupItem value={item} id={itemId} />
                    <Label
                      htmlFor={itemId}
                      className={`flex h-full min-h-11 flex-1 cursor-pointer items-center text-sm lg:min-h-9 ${
                        selected
                          ? "font-medium text-accent-foreground"
                          : "font-normal"
                      }`}
                    >
                      {toLabel(item)}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;