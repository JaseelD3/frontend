/**
 * Date Utilities
 * Handles ISO date strings from backend like:
 * 2026-02-21T04:21:19.101266Z
 */

export type DateFormat =
  | "date"
  | "datetime"
  | "time"
  | "short"
  | "long"

/**
 * Parse ISO date safely
 */
function parseDate(value?: string | Date | null): Date | null {
  if (!value) return null

  const d = value instanceof Date ? value : new Date(value)

  return isNaN(d.getTime()) ? null : d
}

/**
 * Format date using Intl
 */
export function formatDate(
  value?: string | Date | null,
  format: DateFormat = "date",
  locale = "en-IN"
): string {
  const date = parseDate(value)
  if (!date) return "—"

  switch (format) {
    case "datetime":
      return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date)

    case "time":
      return new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
      }).format(date)

    case "short":
      return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).format(date)

    case "long":
      return new Intl.DateTimeFormat(locale, {
        weekday: "short",
        year: "numeric",
        month: "long",
        day: "2-digit",
      }).format(date)

    default:
      return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "short",
        day: "2-digit",
      }).format(date)
  }
}

/**
 * Relative time (e.g. "2 days ago")
 */
export function formatRelativeDate(
  value?: string | Date | null,
  locale = "en-IN"
): string {
  const date = parseDate(value)
  if (!date) return "—"

  const diff = Date.now() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })

  if (minutes < 60) return rtf.format(-minutes, "minute")
  if (hours < 24) return rtf.format(-hours, "hour")
  return rtf.format(-days, "day")
}