import { Check } from "lucide-react";
import Logo from "@/components/Logo";

// Shared shell for Login and Signup: green brand panel (desktop) + form column.
// panel = { heading, points: string[] }
const AuthLayout = ({ panel, children }) => (
  <div className="grid min-h-screen lg:grid-cols-[5fr_7fr]">
    <aside className="hidden bg-primary text-primary-foreground lg:block">
      <div className="sticky top-0 flex h-screen flex-col p-12">
        <Logo inverted />

        <div className="my-auto max-w-md">
          <p className="font-heading text-h1">{panel.heading}</p>

          <ul className="mt-8 flex flex-col gap-4">
            {panel.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-highlight"
                  aria-hidden="true"
                />
                <span className="text-primary-foreground/85">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>

    <main
      id="main"
      className="flex items-center justify-center px-4 py-10 sm:px-8"
    >
      <div className="w-full max-w-md">
        <Logo className="mb-10 lg:hidden" />
        {children}
      </div>
    </main>
  </div>
);

export default AuthLayout;