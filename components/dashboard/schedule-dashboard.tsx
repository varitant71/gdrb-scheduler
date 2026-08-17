"use client"

import { useMemo, useState } from "react"

import { EventDetailSheet } from "@/components/dashboard/event-detail-sheet"
import { ScheduleAgendaView } from "@/components/dashboard/schedule-agenda-view"
import { ScheduleCalendarView } from "@/components/dashboard/schedule-calendar-view"
import { ScheduleFilters } from "@/components/dashboard/schedule-filters"
import { ScheduleHeader } from "@/components/dashboard/schedule-header"
import { ScheduleStats } from "@/components/dashboard/schedule-stats"
import { ScheduleTableView } from "@/components/dashboard/schedule-table-view"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  filterEvents,
  getUniqueDepartments,
  getUpcomingEvents,
  type ScheduleEvent,
} from "@/lib/schedule"

type ScheduleDashboardProps = {
  events: ScheduleEvent[]
  fetchedAt: string
}

export function ScheduleDashboard({ events, fetchedAt }: ScheduleDashboardProps) {
  const [query, setQuery] = useState("")
  const [department, setDepartment] = useState("all")
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const departments = useMemo(() => getUniqueDepartments(events), [events])

  const filteredEvents = useMemo(
    () => filterEvents(events, query, department),
    [events, query, department]
  )

  const upcomingEvents = useMemo(
    () => getUpcomingEvents(filteredEvents, 3),
    [filteredEvents]
  )

  const handleSelectEvent = (event: ScheduleEvent) => {
    setSelectedEvent(event)
    setSheetOpen(true)
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <ScheduleHeader fetchedAt={fetchedAt} />
      <ScheduleStats events={events} />
      <UpcomingEvents events={upcomingEvents} onSelect={handleSelectEvent} />

      <div className="space-y-4">
        <ScheduleFilters
          query={query}
          department={department}
          departments={departments}
          onQueryChange={setQuery}
          onDepartmentChange={setDepartment}
        />

        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-flex">
            <TabsTrigger value="calendar">월간</TabsTrigger>
            <TabsTrigger value="agenda">아젠다</TabsTrigger>
            <TabsTrigger value="table">목록</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="mt-4">
            <ScheduleCalendarView
              events={filteredEvents}
              onSelect={handleSelectEvent}
            />
          </TabsContent>

          <TabsContent value="agenda" className="mt-4">
            <ScheduleAgendaView
              events={filteredEvents}
              onSelect={handleSelectEvent}
            />
          </TabsContent>

          <TabsContent value="table" className="mt-4">
            <ScheduleTableView
              events={filteredEvents}
              onSelect={handleSelectEvent}
            />
          </TabsContent>
        </Tabs>
      </div>

      <EventDetailSheet
        event={selectedEvent}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  )
}
