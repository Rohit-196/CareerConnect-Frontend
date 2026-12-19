import Navbar from "./shared/Navbar";
import Footer from "./Footer";

// Standard page frame: Navbar on top, Footer at the bottom, content in <main id="main">.
const PageShell = ({ children, className = "" }) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main id="main" className={`flex-1 ${className}`}>
      {children}
    </main>
    <Footer />
  </div>
);

export default PageShell;