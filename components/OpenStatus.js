'use client'

import { useState, useEffect } from 'react'

const SCHEDULE = {
  0: null,                                   // Sunday
  1: null,                                   // Monday
  2: { open: '08:30', close: '17:00' },      // Tuesday
  3: { open: '08:30', close: '17:00' },      // Wednesday
  4: { open: '08:30', close: '17:00' },      // Thursday
  5: { open: '08:30', close: '17:00' },      // Friday
  6: { open: '09:00', close: '14:00' },      // Saturday
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number)
  const period = h < 12 ? 'AM' : 'PM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}

function getStatus() {
  const now = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'America/Vancouver' })
  )
  const day = now.getDay()
  const hours = now.getHours()
  const minutes = now.getMinutes()
  const currentMinutes = hours * 60 + minutes

  const todaySchedule = SCHEDULE[day]

  if (todaySchedule) {
    const [openH, openM] = todaySchedule.open.split(':').map(Number)
    const [closeH, closeM] = todaySchedule.close.split(':').map(Number)
    const openMinutes = openH * 60 + openM
    const closeMinutes = closeH * 60 + closeM

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      return { isOpen: true, label: 'Open Now', next: null }
    }
  }

  // Find next opening
  for (let i = 1; i <= 7; i++) {
    const nextDay = (day + i) % 7
    const nextSchedule = SCHEDULE[nextDay]
    if (nextSchedule) {
      return {
        isOpen: false,
        label: 'Closed',
        next: `Opens ${DAY_NAMES[nextDay]} at ${formatTime(nextSchedule.open)}`,
      }
    }
  }

  return { isOpen: false, label: 'Closed', next: null }
}

export default function OpenStatus({ className = '' }) {
  const [mounted, setMounted] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    setMounted(true)
    setStatus(getStatus())

    const interval = setInterval(() => {
      setStatus(getStatus())
    }, 60_000)

    return () => clearInterval(interval)
  }, [])

  // Render nothing during SSR to avoid hydration mismatch
  if (!mounted || !status) return null

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm ${className}`}
      aria-live="polite"
      aria-label={status.next ? `${status.label}. ${status.next}` : status.label}
    >
      {/* Status dot */}
      <span
        className={status.isOpen ? 'status-pulse' : ''}
        style={{
          display: 'inline-block',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: status.isOpen ? '#22c55e' : '#9ca3af',
          flexShrink: 0,
        }}
        aria-hidden="true"
      />

      <span style={{ color: status.isOpen ? '#22c55e' : 'var(--color-text-muted)' }}>
        {status.label}
      </span>

      {status.next && (
        <span style={{ color: 'var(--color-text-muted)' }}>
          &middot; {status.next}
        </span>
      )}
    </span>
  )
}
