// Short date: "Aug 18, 2025"
export function formatDate(date: Date) {
  if (typeof date === "string") date = new Date(date);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

// Date + time: "Aug 18, 2025, 2:45 PM"
export function formatDateTime(date: Date) {
  if (typeof date === "string") date = new Date(date);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

// Relative: "2 hours ago", "yesterday"
export function formatRelative(date: Date) {
  if (typeof date === "string") date = new Date(date);
  const diff = date.getTime() - Date.now();
  const absDiff = Math.abs(diff);

  const units: any[] = [
    { max: 60, value: 1, name: "second" },
    { max: 3600, value: 60, name: "minute" },
    { max: 86400, value: 3600, name: "hour" },
    { max: 604800, value: 86400, name: "day" },
    { max: 2629800, value: 604800, name: "week" },
    { max: 31557600, value: 2629800, name: "month" },
    { max: Infinity, value: 31557600, name: "year" },
  ];

  const seconds = Math.round(diff / 1000);
  const unit = units.find(u => absDiff < u.max);
  const value = Math.round(seconds / unit.value);

  return new Intl.RelativeTimeFormat("en", { numeric: "auto" })
    .format(value, unit.name);
}

export function formatSmartDate(date: Date) {
  if (typeof date === "string") date = new Date(date);
  const diffDays = Math.abs(Date.now() - date.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays > 7) {
    return formatDate(date);
  }
  return formatRelative(date);
}

export function formatSmartDateTime(date: Date) {
  if (typeof date === "string") date = new Date(date);
  const diffDays = Math.abs(Date.now() - date.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays > 7) {
    return formatDateTime(date);
  }
  return formatRelative(date);
}