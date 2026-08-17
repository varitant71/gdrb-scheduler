"use client"

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  formatEventDateShort,
  getDepartmentColor,
  parseTimeToMinutes,
  type ScheduleEvent,
} from "@/lib/schedule"

type SortKey = "date" | "time" | "title" | "department"
type SortDirection = "asc" | "desc"

type ScheduleTableViewProps = {
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
}

export function ScheduleTableView({
  events,
  onSelect,
}: ScheduleTableViewProps) {
  const [sortKey, setSortKey] = useState<SortKey>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const sortedEvents = useMemo(() => {
    const copy = [...events]

    copy.sort((a, b) => {
      let result = 0

      switch (sortKey) {
        case "date":
          result = a.date.getTime() - b.date.getTime()
          break
        case "time":
          result = parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time)
          break
        case "title":
          result = a.title.localeCompare(b.title, "ko")
          break
        case "department":
          result = a.department.localeCompare(b.department, "ko")
          break
      }

      return sortDirection === "asc" ? result : -result
    })

    return copy
  }, [events, sortKey, sortDirection])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(key)
    setSortDirection("asc")
  }

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) {
      return <ArrowUpDown className="size-3.5 text-muted-foreground" />
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="size-3.5" />
    ) : (
      <ArrowDown className="size-3.5" />
    )
  }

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
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <button
                    type="button"
                    onClick={() => toggleSort("date")}
                    className="inline-flex items-center gap-1 font-medium"
                  >
                    날짜
                    <SortIcon column="date" />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    type="button"
                    onClick={() => toggleSort("time")}
                    className="inline-flex items-center gap-1 font-medium"
                  >
                    시간
                    <SortIcon column="time" />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    type="button"
                    onClick={() => toggleSort("title")}
                    className="inline-flex items-center gap-1 font-medium"
                  >
                    일정
                    <SortIcon column="title" />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    type="button"
                    onClick={() => toggleSort("department")}
                    className="inline-flex items-center gap-1 font-medium"
                  >
                    부서
                    <SortIcon column="department" />
                  </button>
                </TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedEvents.map((event) => (
                <TableRow
                  key={event.id}
                  className="cursor-pointer"
                  onClick={() => onSelect(event)}
                >
                  <TableCell className="whitespace-nowrap">
                    {formatEventDateShort(event.date)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">
                    {event.isAllDay ? "종일" : event.time}
                  </TableCell>
                  <TableCell className="max-w-[280px]">
                    <div>
                      <p className="truncate font-medium">{event.title}</p>
                      {event.note && (
                        <p className="truncate text-xs text-muted-foreground">
                          {event.note}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={getDepartmentColor(event.department)}
                    >
                      {event.department}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {event.isCompleted ? (
                      <Badge variant="secondary">완료</Badge>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
