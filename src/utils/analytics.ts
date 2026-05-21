// Analytics - user-facing events are collected locally for self-analysis

const STORAGE_KEY = 'cad-analytics-events'

export function track(event: string, properties?: Record<string, unknown>) {
  try {
    const events = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    events.push({
      event,
      properties,
      timestamp: Date.now(),
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events.slice(-1000)))
  } catch {
    // silently fail
  }
}

export function getAnalyticsSummary() {
  try {
    const events = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return {
      totalEvents: events.length,
      lastEvent: events[events.length - 1]?.event || null,
    }
  } catch {
    return { totalEvents: 0, lastEvent: null }
  }
}

export function exportAnalyticsData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function clearAnalytics() {
  localStorage.removeItem(STORAGE_KEY)
}
