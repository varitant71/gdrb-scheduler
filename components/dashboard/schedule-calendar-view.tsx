"use client"

import { ko } from "date-fns/locale"
import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  formatEventDate,
  getDepartmentColor,
  getEventsForDate,
  isHolidayEvent,
  isToday,
  type ScheduleEvent,
} from "@/lib/schedule"

type ScheduleCalendarViewProps = {
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
}

export function ScheduleCalendarView({
  events,
  onSelect,
}: ScheduleCalendarViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(
    events[0]?.date ?? new Date(2025, 11, 1)
  )

  const selectedDayEvents = useMemo(
    () => getEventsForDate(events, selectedDate),
    [events, selectedDate]
  )

  const eventDates = useMemo(
    () => events.map((event) => event.date),
    [events]
  )

  const modifiers = useMemo(
    () => ({
      hasEvent: eventDates,
      today: [new Date()],
    }),
    [eventDates]
  )

  const modifiersClassNames = {
    hasEvent:
      "after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-primary",
    today: "ring-2 ring-primary/40 ring-offset-2 ring-offset-background",
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
      <Card className="w-fit">
        <CardContent className="p-2">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => date && setSelectedDate(date)}
            defaultMonth={new Date(2025, 11, 1)}
            locale={ko}
            modifiers={modifiers}
            modifiersClassNames={modifiersClassNames}
            className="rounded-lg"
          />
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">
              {formatEventDate(selectedDate)}
            </CardTitle>
            {isToday(selectedDate) && <Badge>오늘</Badge>}
          </div>
        </CardHeader>
        <CardContent>
          {selectedDayEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              선택한 날짜에 일정이 없습니다.
            </p>
          ) : (
            <ScrollArea className="max-h-[420px] pr-4">
              <div className="space-y-3">
                {selectedDayEvents.map((event) => {
                  const isHoliday = isHolidayEvent(event)
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => onSelect(event)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors hover:bg-muted/50 ${
                        isHoliday ? "border-dashed bg-muted/30" : ""
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={getDepartmentColor(event.department)}
                        >
                          {event.department}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {event.isAllDay ? "종일" : event.time}
                        </span>
                        {event.isCompleted && (
                          <Badge variant="secondary">완료</Badge>
                        )}
                      </div>
                      <p className="font-medium">{event.title}</p>
                      {event.note && (
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                          {event.note}
                        </p>
                      )}
                    </button>
                  )
                })}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
