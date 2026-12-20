import { useRouteError } from "react-router-dom";

// A page chunk that no longer exists on the server (typically right after a deploy).
const isChunkError = (error) =>
  /dynamically imported module|importing a module script|loading chunk/i.test(
    error?.message || ""
  );

// Full-screen "something broke" message with a reload button.
const ErrorFallback = ({ chunk = false }) => (
  <div
    role="alert"
    className="grid min-h-screen place-items-center px-4 text-center"
  >
    <div className="max-w-sm">
      <h1 className="text-h2">
        {chunk ? "A new version is available" : "Something went wrong"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {chunk
          ? "CareerConnect was updated while this page was open. Reload to continue."
          : "The page couldn't load. Reloading usually fixes it."}
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground"
      >
        Reload page
      </button>
    </div>
  </div>
);

// Used as the router's errorElement, so errors inside any page show this
// instead of React Router's default developer-style error screen.
export const RouteErrorFallback = () => {
  const error = useRouteError();
  console.error("Route failed to render:", error);
  return <ErrorFallback chunk={isChunkError(error)} />;
};

export default ErrorFallback;