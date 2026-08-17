"use client"

import { Clock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  formatEventDateShort,
  getDepartmentColor,
  type ScheduleEvent,
} from "@/lib/schedule"

type UpcomingEventsProps = {
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
}

export function UpcomingEvents({ events, onSelect }: UpcomingEventsProps) {
  if (events.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">다음 일정</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            예정된 일정이 없습니다.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">다음 일정</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        {events.map((event) => (
          <button
            key={event.id}
            type="button"
            onClick={() => onSelect(event)}
            className="rounded-xl border bg-card p-4 text-left transition-colors hover:bg-muted/50"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {formatEventDateShort(event.date)}
              </span>
              <Badge variant="outline" className={getDepartmentColor(event.department)}>
                {event.department}
              </Badge>
            </div>
            <p className="line-clamp-2 font-medium">{event.title}</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" />
              {event.isAllDay ? "종일" : event.time}
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
