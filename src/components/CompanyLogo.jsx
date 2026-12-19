import React, { useState } from "react";

// Company logo with an initial-letter fallback when the logo is missing or fails to load.
const CompanyLogo = ({ company, className = "size-12" }) => {
  const [failed, setFailed] = useState(false);
  const logo = company?.logo;
  const initial = company?.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-lg border bg-muted font-heading font-semibold text-muted-foreground ${className}`}
    >
      {logo && !failed ? (
        <img
          src={logo}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        initial
      )}
    </span>
  );
};

export default CompanyLogo;