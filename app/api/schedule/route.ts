import { NextResponse } from "next/server"

import { fetchScheduleEvents } from "@/lib/sheets"
import { serializeEvent } from "@/lib/schedule"

export const revalidate = 300

export async function GET() {
  try {
    const events = await fetchScheduleEvents()

    return NextResponse.json({
      events: events.map(serializeEvent),
      fetchedAt: new Date().toISOString(),
      count: events.length,
    })
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "일정 데이터를 불러오는 중 오류가 발생했습니다."

    return NextResponse.json({ error: message }, { status: 502 })
  }
}
