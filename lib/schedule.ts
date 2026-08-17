import {
  compareAsc,
  endOfWeek,
  format,
  isSameDay,
  isToday,
  isWithinInterval,
  parse,
  startOfDay,
  startOfWeek,
} from "date-fns"
import { ko } from "date-fns/locale"

export type ScheduleEvent = {
  id: string
  date: Date
  dayOfWeek: string
  time: string
  isAllDay: boolean
  title: string
  department: string
  status: string | null
  isCompleted: boolean
  note: string | null
}

export type ScheduleEventSerialized = Omit<ScheduleEvent, "date"> & {
  date: string
}

export function serializeEvent(event: ScheduleEvent): ScheduleEventSerialized {
  return {
    ...event,
    date: event.date.toISOString(),
  }
}

export function deserializeEvent(event: ScheduleEventSerialized): ScheduleEvent {
  return {
    ...event,
    date: new Date(event.date),
  }
}

export function parseSheetDate(value: string): Date | null {
  const trimmed = value.trim()
  if (!trimmed) return null

  const formats = ["yyyy. M. d", "yyyy. MM. dd", "yyyy.M.d"]
  for (const dateFormat of formats) {
    const parsed = parse(trimmed, dateFormat, new Date())
    if (!Number.isNaN(parsed.getTime())) {
      return startOfDay(parsed)
    }
  }

  return null
}

export function parseTimeToMinutes(time: string): number {
  if (!time || time === "종일") return 0
  const match = time.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return 0
  return Number(match[1]) * 60 + Number(match[2])
}

export function formatEventDate(date: Date): string {
  return format(date, "M월 d일 (EEE)", { locale: ko })
}

export function formatEventDateShort(date: Date): string {
  return format(date, "M/d (EEE)", { locale: ko })
}

export function getDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd")
}

export function groupEventsByDate(
  events: ScheduleEvent[]
): Map<string, ScheduleEvent[]> {
  const grouped = new Map<string, ScheduleEvent[]>()

  for (const event of events) {
    const key = getDateKey(event.date)
    const existing = grouped.get(key) ?? []
    existing.push(event)
    grouped.set(key, existing)
  }

  for (const [, dayEvents] of grouped) {
    dayEvents.sort((a, b) => {
      if (a.isAllDay !== b.isAllDay) return a.isAllDay ? -1 : 1
      return parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time)
    })
  }

  return grouped
}

export function sortEvents(events: ScheduleEvent[]): ScheduleEvent[] {
  return [...events].sort((a, b) => {
    const dateCompare = compareAsc(a.date, b.date)
    if (dateCompare !== 0) return dateCompare
    if (a.isAllDay !== b.isAllDay) return a.isAllDay ? -1 : 1
    return parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time)
  })
}

export function getUniqueDepartments(events: ScheduleEvent[]): string[] {
  return [...new Set(events.map((event) => event.department).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b, "ko")
  )
}

export function filterEvents(
  events: ScheduleEvent[],
  query: string,
  department: string | null
): ScheduleEvent[] {
  const normalizedQuery = query.trim().toLowerCase()

  return events.filter((event) => {
    const matchesDepartment =
      !department || department === "all" || event.department === department

    if (!normalizedQuery) return matchesDepartment

    const haystack = [
      event.title,
      event.department,
      event.note ?? "",
      event.time,
      formatEventDate(event.date),
    ]
      .join(" ")
      .toLowerCase()

    return matchesDepartment && haystack.includes(normalizedQuery)
  })
}

export function getEventsForDate(
  events: ScheduleEvent[],
  date: Date
): ScheduleEvent[] {
  return sortEvents(events.filter((event) => isSameDay(event.date, date)))
}

export function getTodayEvents(events: ScheduleEvent[]): ScheduleEvent[] {
  return getEventsForDate(events, new Date())
}

export function getThisWeekEvents(events: ScheduleEvent[]): ScheduleEvent[] {
  const now = new Date()
  const interval = {
    start: startOfWeek(now, { weekStartsOn: 1 }),
    end: endOfWeek(now, { weekStartsOn: 1 }),
  }

  return sortEvents(
    events.filter((event) => isWithinInterval(event.date, interval))
  )
}

export function getUpcomingEvents(
  events: ScheduleEvent[],
  limit = 3
): ScheduleEvent[] {
  const today = startOfDay(new Date())

  return sortEvents(
    events.filter((event) => event.date >= today)
  ).slice(0, limit)
}

export function isHolidayEvent(event: ScheduleEvent): boolean {
  const keywords = ["공휴일", "휴무", "휴가"]
  return (
    event.isAllDay &&
    keywords.some(
      (keyword) =>
        event.title.includes(keyword) || (event.note ?? "").includes(keyword)
    )
  )
}

const DEPARTMENT_COLORS: Record<string, string> = {
  "경영 기획팀": "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  "영업 1팀": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  "영업/마케팅팀": "bg-teal-500/15 text-teal-700 dark:text-teal-300",
  "IT 기술팀": "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  "구매/법무팀": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "디자인/개발팀": "bg-pink-500/15 text-pink-700 dark:text-pink-300",
  "마케팅팀": "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  "인사 총무팀": "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  "개발팀": "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  "재무 회계팀": "bg-lime-500/15 text-lime-700 dark:text-lime-300",
  "생산/물류팀": "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  "생산/재고팀": "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  "해외 사업팀": "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300",
  "전 부서": "bg-neutral-500/15 text-neutral-700 dark:text-neutral-300",
  나: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  "-": "bg-muted text-muted-foreground",
}

export function getDepartmentColor(department: string): string {
  return (
    DEPARTMENT_COLORS[department] ??
    "bg-primary/10 text-primary"
  )
}

export { isToday, isSameDay }
