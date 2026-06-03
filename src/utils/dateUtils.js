export const timeAgo = (dateStr) => {
  const now = new Date();
  const past = new Date(dateStr);
  const diff = Math.floor((now - past) / 1000); // saniyə

  if (diff < 60) return `${diff} saniyə əvvəl`;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} months ago`;
  return `${Math.floor(diff / 31536000)} years ago`;
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-EN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
