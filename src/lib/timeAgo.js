// "Today", "3 days ago", "2 months ago". Returns "" for a missing or invalid date.
export const timeAgo = (date) => {
  const time = new Date(date).getTime();
  if (!date || Number.isNaN(time)) return "";

  const days = Math.floor((Date.now() - time) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;

  const years = Math.floor(days / 365);
  return years === 1 ? "1 year ago" : `${years} years ago`;
};