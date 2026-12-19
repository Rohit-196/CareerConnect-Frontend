// Pulsing placeholder bar/box for loading states. Size it with className (h-*, w-*).
const SkeletonBlock = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-md bg-muted ${className}`}
  />
);

export default SkeletonBlock;