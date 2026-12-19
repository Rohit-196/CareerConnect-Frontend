import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Logo from "@/components/Logo";

const exploreLinks = [
  { name: "Find jobs", path: "/jobs" },
  { name: "Browse", path: "/browse" },
];

const guestLinks = [
  { name: "Log in", path: "/login" },
  { name: "Create an account", path: "/signup" },
];

const studentLinks = [
  { name: "My profile", path: "/profile" },
  { name: "Applied jobs", path: "/applied-jobs" },
];

const recruiterLinks = [
  { name: "Companies", path: "/admin/companies" },
  { name: "Posted jobs", path: "/admin/jobs" },
  { name: "Post a job", path: "/admin/job/create" },
];

const FooterColumn = ({ title, links }) => (
  <nav aria-label={title}>
    <h2 className="font-heading text-sm font-semibold">{title}</h2>
    <ul className="mt-3 flex flex-col">
      {links.map((link) => (
        <li key={link.path}>
          <Link
            to={link.path}
            className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground md:min-h-8"
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => {
  const { user } = useSelector((store) => store.auth);

  const accountColumn = !user
    ? { title: "Get started", links: guestLinks }
    : user.role === "recruiter"
      ? { title: "Recruiter tools", links: recruiterLinks }
      : { title: "Your account", links: studentLinks };

  return (
    <footer className="border-t bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Browse openings, apply, and track every application in one place.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <FooterColumn title="Explore" links={exploreLinks} />
            <FooterColumn
              title={accountColumn.title}
              links={accountColumn.links}
            />
          </div>
        </div>

        <p className="mt-10 border-t pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} CareerConnect. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;