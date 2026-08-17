"use client"

import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { useMemo } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  formatEventDate,
  getDateKey,
  getDepartmentColor,
  groupEventsByDate,
  isHolidayEvent,
  isToday,
  sortEvents,
  type ScheduleEvent,
} from "@/lib/schedule"

type ScheduleAgendaViewProps = {
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
}

export function ScheduleAgendaView({
  events,
  onSelect,
}: ScheduleAgendaViewProps) {
  const grouped = useMemo(() => {
    const map = groupEventsByDate(events)
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [events])

  const todayKey = getDateKey(new Date())

  if (events.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          조건에 맞는 일정이 없습니다.
        </CardContent>
      </Card>
    )
  }

  return (
    <ScrollArea className="h-[600px] pr-4">
      <div className="space-y-6">
        {grouped.map(([dateKey, dayEvents]) => {
          const date = dayEvents[0].date
          const isTodayDate = dateKey === todayKey

          return (
            <section key={dateKey}>
              <div className="sticky top-0 z-10 mb-3 flex items-center gap-2 bg-background/95 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/80">
                <h3 className="text-sm font-semibold">
                  {formatEventDate(date)}
                </h3>
                {isTodayDate && <Badge>오늘</Badge>}
                <span className="text-xs text-muted-foreground">
                  {dayEvents.length}건
                </span>
              </div>

              <div className="relative space-y-3 border-l-2 border-muted pl-6">
                {dayEvents.map((event, index) => {
                  const isHoliday = isHolidayEvent(event)
                  return (
                    <div key={event.id} className="relative">
                      <span
                        className={`absolute top-4 -left-[1.6rem] size-3 rounded-full border-2 border-background ${
                          isTodayDate ? "bg-primary" : "bg-muted-foreground/50"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => onSelect(event)}
                        className={`w-full rounded-xl border p-4 text-left transition-colors hover:bg-muted/50 ${
                          isHoliday ? "border-dashed bg-muted/30" : ""
                        } ${isTodayDate ? "border-primary/30 bg-primary/5" : ""}`}
                      >
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium tabular-nums">
                            {event.isAllDay ? "종일" : event.time}
                          </span>
                          <Badge
                            variant="outline"
                            className={getDepartmentColor(event.department)}
                          >
                            {event.department}
                          </Badge>
                          {event.isCompleted && (
                            <Badge variant="secondary">완료</Badge>
                          )}
                        </div>
                        <p className="font-medium">{event.title}</p>
                        {event.note && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {event.note}
                          </p>
                        )}
                      </button>
                      {index < dayEvents.length - 1 && (
                        <Separator className="my-3 ml-0 w-auto" />
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </ScrollArea>
  )
}

export function ScheduleAgendaSummary({ events }: { events: ScheduleEvent[] }) {
  const sorted = sortEvents(events)
  const next = sorted[0]

  if (!next) return null

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">가장 가까운 일정</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-medium">{next.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {format(next.date, "M월 d일 (EEE)", { locale: ko })}{" "}
          {next.isAllDay ? "· 종일" : `· ${next.time}`}
        </p>
      </CardContent>
    </Card>
  )
}

export { isToday }
