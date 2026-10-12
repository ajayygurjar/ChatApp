export const formatTime = (value) =>
  new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

export const dayKey = (value) => startOfDay(new Date(value)).getTime()

// "Today" / "Yesterday" / "Mon, 5 Oct" / "5 Oct 2024"
export const dayLabel = (value) => {
  const d = new Date(value)
  const diffDays = Math.round((startOfDay(new Date()) - startOfDay(d)) / 86400000)
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  const sameYear = d.getFullYear() === new Date().getFullYear()
  return d.toLocaleDateString([], sameYear
    ? { weekday: 'short', day: 'numeric', month: 'short' }
    : { day: 'numeric', month: 'short', year: 'numeric' })
}
