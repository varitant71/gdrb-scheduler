import { AlertCircle } from "lucide-react"

import { ScheduleDashboard } from "@/components/dashboard/schedule-dashboard"
import { Card, CardContent } from "@/components/ui/card"
import { fetchScheduleEvents } from "@/lib/sheets"

export default async function Page() {
  try {
    const events = await fetchScheduleEvents()

    return (
      <ScheduleDashboard events={events} fetchedAt={new Date().toISOString()} />
    )
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "일정 데이터를 불러오는 중 오류가 발생했습니다."

    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <AlertCircle className="size-10 text-destructive" />
            <h1 className="text-lg font-semibold">일정을 불러올 수 없습니다</h1>
            <p className="text-sm text-muted-foreground">{message}</p>
            <p className="text-xs text-muted-foreground">
              Google Sheets가 공개 설정되어 있는지, GOOGLE_SHEET_CSV_URL
              환경변수가 올바른지 확인해 주세요.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }
}
