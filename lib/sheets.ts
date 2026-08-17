import {
  parseSheetDate,
  type ScheduleEvent,
  sortEvents,
} from "@/lib/schedule"

function parseCsvLine(line: string): string[] {
  const fields: string[] = []
  let current = ""
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const next = line[i + 1]

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
      continue
    }

    if (char === "," && !inQuotes) {
      fields.push(current)
      current = ""
      continue
    }

    current += char
  }

  fields.push(current)
  return fields
}

function parseCsv(text: string): string[][] {
  return text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0)
    .map(parseCsvLine)
}

function normalizeStatus(value: string): { status: string | null; isCompleted: boolean } {
  const trimmed = value.trim()
  if (!trimmed) return { status: null, isCompleted: false }

  const lower = trimmed.toLowerCase()
  if (lower === "true" || trimmed === "완료") {
    return { status: "완료", isCompleted: true }
  }
  if (lower === "false" || trimmed === "미완료") {
    return { status: "미완료", isCompleted: false }
  }

  return { status: trimmed, isCompleted: trimmed.includes("완료") }
}

function rowToEvent(row: string[], index: number): ScheduleEvent | null {
  const [dateRaw, dayOfWeek, timeRaw, title, department, statusRaw, note] = row

  if (!dateRaw?.trim() || !title?.trim()) return null

  const date = parseSheetDate(dateRaw)
  if (!date) return null

  const time = (timeRaw ?? "").trim() || "종일"
  const isAllDay = time === "종일"
  const { status, isCompleted } = normalizeStatus(statusRaw ?? "")

  return {
    id: `${date.toISOString()}-${index}`,
    date,
    dayOfWeek: (dayOfWeek ?? "").trim(),
    time,
    isAllDay,
    title: title.trim(),
    department: (department ?? "").trim() || "-",
    status,
    isCompleted,
    note: (note ?? "").trim() || null,
  }
}

export function parseScheduleCsv(csvText: string): ScheduleEvent[] {
  const rows = parseCsv(csvText)
  if (rows.length <= 1) return []

  const dataRows = rows.slice(1)
  const events = dataRows
    .map((row, index) => rowToEvent(row, index))
    .filter((event): event is ScheduleEvent => event !== null)

  return sortEvents(events)
}

export async function fetchScheduleEvents(): Promise<ScheduleEvent[]> {
  const csvUrl = process.env.GOOGLE_SHEET_CSV_URL

  if (!csvUrl) {
    throw new Error("GOOGLE_SHEET_CSV_URL 환경변수가 설정되지 않았습니다.")
  }

  const response = await fetch(csvUrl, {
    next: { revalidate: 300 },
  })

  if (!response.ok) {
    throw new Error(`스프레드시트를 불러오지 못했습니다. (${response.status})`)
  }

  const csvText = await response.text()
  return parseScheduleCsv(csvText)
}
