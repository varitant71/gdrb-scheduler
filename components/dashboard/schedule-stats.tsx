import { Building2, CalendarCheck, CalendarRange, ListChecks } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  getThisWeekEvents,
  getTodayEvents,
  getUniqueDepartments,
  type ScheduleEvent,
} from "@/lib/schedule"

type ScheduleStatsProps = {
  events: ScheduleEvent[]
}

export function ScheduleStats({ events }: ScheduleStatsProps) {
  const todayEvents = getTodayEvents(events)
  const weekEvents = getThisWeekEvents(events)
  const departments = getUniqueDepartments(events)

  const stats = [
    {
      title: "총 일정",
      value: events.length,
      description: "12월 전체 일정",
      icon: ListChecks,
    },
    {
      title: "이번 주",
      value: weekEvents.length,
      description: "이번 주 일정",
      icon: CalendarRange,
    },
    {
      title: "오늘",
      value: todayEvents.length,
      description: "오늘 예정 일정",
      icon: CalendarCheck,
    },
    {
      title: "담당 부서",
      value: departments.length,
      description: "참여 부서 수",
      icon: Building2,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
