import { Component } from "react";
import ErrorFallback from "@/components/ErrorFallback";
import { hideSplash } from "@/lib/splash";

// Last line of defence for errors outside the router (for example in the Redux
// or Toaster setup): show a message instead of a blank screen or a splash that
// never goes away. Errors inside pages are handled by the router's errorElement.
class RootErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("CareerConnect failed to render:", error, info);
    hideSplash();
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <ErrorFallback />;
  }
}

export default RootErrorBoundary;