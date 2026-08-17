"use client"

import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { CalendarDays, RefreshCw } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"

import { Button } from "@/components/ui/button"

type ScheduleHeaderProps = {
  fetchedAt: string
}

export function ScheduleHeader({ fetchedAt }: ScheduleHeaderProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    startTransition(() => {
      router.refresh()
      setTimeout(() => setIsRefreshing(false), 500)
    })
  }

  const lastUpdated = format(new Date(fetchedAt), "M월 d일 HH:mm", { locale: ko })

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <CalendarDays className="size-5" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            골든래빗 2025년 12월 일정
          </h1>
          <p className="text-sm text-muted-foreground">
            마지막 갱신: {lastUpdated}
          </p>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={handleRefresh}
        disabled={isPending || isRefreshing}
        className="self-start sm:self-auto"
      >
        <RefreshCw
          className={`size-4 ${isPending || isRefreshing ? "animate-spin" : ""}`}
        />
        새로고침
      </Button>
    </div>
  )
}
