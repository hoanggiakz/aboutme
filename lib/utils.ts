import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path = "/") {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000";
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatDateRange(
  startDate?: Date | string | null,
  endDate?: Date | string | null,
) {
  if (!startDate) return "";
  const normalizedStart = new Date(startDate);
  const normalizedEnd = endDate ? new Date(endDate) : null;
  if (Number.isNaN(normalizedStart.getTime())) return "";
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  });
  const start = formatter.format(normalizedStart);
  const end =
    normalizedEnd && !Number.isNaN(normalizedEnd.getTime())
      ? formatter.format(normalizedEnd)
      : "Present";
  return `${start} - ${end}`;
}
