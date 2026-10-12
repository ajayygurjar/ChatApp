import { useCallback, useEffect, useRef } from 'react'

// Keeps a chat scroller pinned to the newest message while the user is at the bottom, and follows late
// layout changes (an image finishing loading, the AI chips appearing above the composer).
// Only real user gestures (wheel / touch / keyboard / scrollbar) can turn "follow" off — programmatic
// scrolls must not, because their scroll events race with those late layout changes.
export default function useStickToBottom() {
  const scrollRef = useRef(null)
  const contentRef = useRef(null)
  const stick = useRef(true)

  useEffect(() => {
    const el = scrollRef.current
    const content = contentRef.current
    if (!el) return

    let userUntil = 0
    const mark = () => { userUntil = Date.now() + 600 }
    const onScroll = () => {
      if (Date.now() < userUntil) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 90
    }
    const gestures = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keydown']
    gestures.forEach((ev) => el.addEventListener(ev, mark, { passive: true }))
    el.addEventListener('scroll', onScroll, { passive: true })

    let ro
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { if (stick.current) el.scrollTop = el.scrollHeight })
      ro.observe(el)
      if (content) ro.observe(content)
    }

    return () => {
      gestures.forEach((ev) => el.removeEventListener(ev, mark))
      el.removeEventListener('scroll', onScroll)
      if (ro) ro.disconnect()
    }
  }, [])

  const scrollToBottom = useCallback((smooth = false) => {
    const el = scrollRef.current
    if (!el) return
    stick.current = true
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  return { scrollRef, contentRef, scrollToBottom }
}
