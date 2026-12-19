import { GraduationCap, BriefcaseBusiness } from "lucide-react";

const ROLES = [
  { value: "student", label: "Student", hint: "Find jobs", icon: GraduationCap },
  {
    value: "recruiter",
    label: "Recruiter",
    hint: "Hire talent",
    icon: BriefcaseBusiness,
  },
];

// Two radio cards. Real radio inputs, so arrow keys and screen readers work.
const RoleSelector = ({ legend, value, onChange }) => (
  <fieldset>
    <legend className="mb-2 text-sm font-medium">{legend}</legend>

    <div className="grid grid-cols-2 gap-3">
      {ROLES.map((item) => {
        const Icon = item.icon;

        return (
          <label key={item.value} className="cursor-pointer">
            <input
              type="radio"
              name="role"
              value={item.value}
              checked={value === item.value}
              onChange={() => onChange(item.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-14 items-center gap-3 rounded-lg border bg-card px-4 py-2.5 transition-colors duration-150 hover:border-primary/40 peer-checked:border-primary peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="block text-xs opacity-75">{item.hint}</span>
              </span>
            </span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

export default RoleSelector;