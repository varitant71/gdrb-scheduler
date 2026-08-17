"use client"

import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { Building2, Calendar, Clock, FileText, Tag } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  formatEventDate,
  getDepartmentColor,
  isHolidayEvent,
  type ScheduleEvent,
} from "@/lib/schedule"

type EventDetailSheetProps = {
  event: ScheduleEvent | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EventDetailSheet({
  event,
  open,
  onOpenChange,
}: EventDetailSheetProps) {
  if (!event) return null

  const isHoliday = isHolidayEvent(event)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="pr-8 text-left leading-snug">
            {event.title}
          </SheetTitle>
          <SheetDescription className="text-left">
            {formatEventDate(event.date)}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4 px-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className={getDepartmentColor(event.department)}>
              <Building2 className="size-3" />
              {event.department}
            </Badge>
            {event.isAllDay ? (
              <Badge variant="secondary">종일</Badge>
            ) : (
              <Badge variant="secondary">
                <Clock className="size-3" />
                {event.time}
              </Badge>
            )}
            {isHoliday && <Badge variant="outline">휴무/공휴일</Badge>}
            {event.isCompleted && <Badge>완료</Badge>}
          </div>

          <Separator />

          <dl className="space-y-3 text-sm">
            <div className="flex gap-3">
              <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div>
                <dt className="font-medium">날짜</dt>
                <dd className="text-muted-foreground">
                  {format(event.date, "yyyy년 M월 d일 (EEEE)", { locale: ko })}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div>
                <dt className="font-medium">시간</dt>
                <dd className="text-muted-foreground">
                  {event.isAllDay ? "종일" : event.time}
                </dd>
              </div>
            </div>
            {event.status && (
              <div className="flex gap-3">
                <Tag className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="font-medium">진행 상태</dt>
                  <dd className="text-muted-foreground">{event.status}</dd>
                </div>
              </div>
            )}
            {event.note && (
              <div className="flex gap-3">
                <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <dt className="font-medium">비고</dt>
                  <dd className="text-muted-foreground">{event.note}</dd>
                </div>
              </div>
            )}
          </dl>
        </div>
      </SheetContent>
    </Sheet>
  )
}
