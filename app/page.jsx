"use client"

import "temporal-polyfill/global"
import { useState } from "react"
import { ScheduleXCalendar, useNextCalendarApp } from "@schedule-x/react"
import {
  createViewDay,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar"
import { createEventsServicePlugin } from "@schedule-x/events-service"
import { createDragAndDropPlugin } from "@schedule-x/drag-and-drop"

export default function ReproPage() {
  const eventsService = useState(() => createEventsServicePlugin())[0]
  const dragAndDrop = useState(() => createDragAndDropPlugin())[0]

  const calendar = useNextCalendarApp({
    views: [createViewMonthGrid(), createViewWeek(), createViewDay()],
    events: [],
    plugins: [eventsService, dragAndDrop],
  })

  return (
    <main>
      <div className="repro-shell">
        <header className="repro-header">
          <h1>Schedule-X React 19 dropdown repro</h1>
          <p>
            Click the Schedule-X view selector or date input. Issue #1336
            reports that the click handler fires, but the Preact dropdown state
            is not rendered under React 19 / Next 16.
          </p>
        </header>

        <section className="calendar-frame" aria-label="Schedule-X calendar">
          <ScheduleXCalendar calendarApp={calendar} />
        </section>
      </div>
    </main>
  )
}
