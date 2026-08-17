"use client"

import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type ScheduleFiltersProps = {
  query: string
  department: string
  departments: string[]
  onQueryChange: (value: string) => void
  onDepartmentChange: (value: string) => void
}

export function ScheduleFilters({
  query,
  department,
  departments,
  onQueryChange,
  onDepartmentChange,
}: ScheduleFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="일정, 부서, 비고 검색..."
          className="pl-9"
        />
      </div>
      <Select
        value={department}
        onValueChange={(value) => onDepartmentChange(value ?? "all")}
      >
        <SelectTrigger className="w-full sm:w-[200px]">
          <SelectValue placeholder="부서 선택" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 부서</SelectItem>
          {departments.map((dept) => (
            <SelectItem key={dept} value={dept}>
              {dept}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
