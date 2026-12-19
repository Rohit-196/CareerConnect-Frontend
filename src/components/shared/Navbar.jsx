import { useEffect, useState } from "react";
import {
  Menu,
  X,
  LogOut,
  User2,
  BriefcaseBusiness,
  Home,
  Building2,
  Search,
  ClipboardList,
  LoaderCircle,
} from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Logo from "@/components/Logo";

import { Link, useNavigate, useLocation } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import { USER_API_END_POINT } from "../utils/constant";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";

const studentLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "Jobs", path: "/jobs", icon: BriefcaseBusiness },
  { name: "Browse", path: "/browse", icon: Search },
  {
    name: "Applied jobs",
    path: "/applied-jobs",
    icon: ClipboardList,
    studentOnly: true,
  },
];

const recruiterLinks = [
  { name: "Companies", path: "/admin/companies", icon: Building2 },
  { name: "Jobs", path: "/admin/jobs", icon: BriefcaseBusiness },
];

// "/jobs" stays highlighted on "/jobs/description/123"; "/" only matches itself.
const isActivePath = (pathname, path) =>
  path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);

const MENU_ROW =
  "flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-150";

const UserAvatar = ({ user, className = "size-9" }) => (
  <Avatar className={className}>
    <AvatarImage src={user?.profile?.profilePhoto || undefined} alt="" />
    <AvatarFallback className="bg-accent font-heading font-semibold text-accent-foreground">
      {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
    </AvatarFallback>
  </Avatar>
);

const NavItem = ({ item, active, mobile = false, onNavigate }) => {
  const Icon = item.icon;

  const layout = mobile
    ? "flex min-h-11 items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium transition-colors duration-150"
    : "relative flex h-16 items-center px-3 text-sm font-medium transition-colors duration-150 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors after:duration-150";

  const state = mobile
    ? active
      ? "bg-accent text-accent-foreground"
      : "text-muted-foreground hover:bg-muted hover:text-foreground"
    : active
      ? "text-foreground after:bg-primary"
      : "text-muted-foreground after:bg-transparent hover:text-foreground hover:after:bg-border";

  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${layout} ${state}`}
    >
      {mobile && <Icon className="size-[18px]" aria-hidden="true" />}
      {item.name}
    </Link>
  );
};

const LogoutButton = ({ onClick, loading }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={loading}
    className={`${MENU_ROW} text-destructive hover:bg-danger-soft disabled:pointer-events-none disabled:opacity-60`}
  >
    {loading ? (
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
    ) : (
      <LogOut className="size-4" aria-hidden="true" />
    )}
    {loading ? "Logging out…" : "Log out"}
  </button>
);

const RoleBadge = ({ role }) => (
  <span className="mt-1.5 inline-block rounded-full bg-accent px-2 py-0.5 text-xs font-medium capitalize text-accent-foreground">
    {role}
  </span>
);

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const logoutHandler = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);

      const res = await axios.post(
        `${USER_API_END_POINT}/logout`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(setUser(null));
        closeMobileMenu();
        navigate("/", { replace: true });

        toast.success(res.data.message || "Logged out successfully.");
      }
    } catch (error) {
      console.error("Logout Error:", error);

      toast.error(
        error.response?.data?.message || "Unable to logout. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  const roleLinks = user?.role === "recruiter" ? recruiterLinks : studentLinks;
  // Guests see the public links; student-only links need a signed-in user.
  const navLinks = roleLinks.filter((item) => user || !item.studentOnly);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Logo onClick={closeMobileMenu} />

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden items-center md:flex">
            {navLinks.map((item) => (
              <NavItem
                key={item.path}
                item={item}
                active={isActivePath(location.pathname, item.path)}
              />
            ))}
          </nav>
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          {!user ? (
            <>
              <Link to="/login" className={buttonVariants({ variant: "ghost" })}>
                Log in
              </Link>
              <Link to="/signup" className={buttonVariants()}>
                Sign up
              </Link>
            </>
          ) : (
            <Popover open={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
              <PopoverTrigger
                aria-label="Open account menu"
                className="grid size-11 place-items-center rounded-full transition-shadow duration-150 hover:ring-2 hover:ring-ring/40"
              >
                <UserAvatar user={user} />
              </PopoverTrigger>

              <PopoverContent align="end" className="w-72 gap-0 p-0">
                <div className="flex items-center gap-3 p-4">
                  <UserAvatar user={user} className="size-11" />
                  <div className="min-w-0">
                    <p className="truncate font-heading font-semibold">
                      {user.fullname}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                    <RoleBadge role={user.role} />
                  </div>
                </div>

                <div className="border-t p-1.5">
                  {user.role === "student" && (
                    <Link
                      to="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className={`${MENU_ROW} hover:bg-muted`}
                    >
                      <User2
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      View profile
                    </Link>
                  )}
                  <LogoutButton
                    onClick={logoutHandler}
                    loading={isLoggingOut}
                  />
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="size-11 md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={
            isMobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-background px-4 pb-6 pt-4 duration-200 animate-in fade-in slide-in-from-top-2 md:hidden"
        >
          {user && (
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-muted p-3">
              <UserAvatar user={user} className="size-11" />
              <div className="min-w-0">
                <p className="truncate font-heading font-semibold">
                  {user.fullname}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
                <RoleBadge role={user.role} />
              </div>
            </div>
          )}

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavItem
                key={item.path}
                item={item}
                mobile
                active={isActivePath(location.pathname, item.path)}
                onNavigate={closeMobileMenu}
              />
            ))}

            {user?.role === "student" && (
              <Link
                to="/profile"
                onClick={closeMobileMenu}
                className={`${MENU_ROW} text-muted-foreground hover:bg-muted hover:text-foreground`}
              >
                <User2 className="size-[18px]" aria-hidden="true" />
                View profile
              </Link>
            )}
          </nav>

          <div className="mt-4 border-t pt-4">
            {user ? (
              <LogoutButton onClick={logoutHandler} loading={isLoggingOut} />
            ) : (
              <div className="grid gap-2">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className={buttonVariants({
                    variant: "outline",
                    className: "min-h-11 w-full",
                  })}
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMobileMenu}
                  className={buttonVariants({ className: "min-h-11 w-full" })}
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;