import { useEffect, useState } from 'react'

// Matches Tailwind's `max-md` (below 768px)
export default function useIsMobile(query = '(max-width: 767px)') {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return isMobile
}
