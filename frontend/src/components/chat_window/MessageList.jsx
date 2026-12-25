import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import useStickToBottom from '../../hooks/useStickToBottom'
import { dayKey, dayLabel, formatTime } from '../../utils/chatFormat'
import { nameColor } from '../../utils/avatar'
import { Avatar } from '../ui/Avatar'
import Icon from '../ui/Icon'
import MediaMessage from './MediaMessage'

const DayDivider = ({ label }) => (
  <div className="mb-1 mt-3 flex justify-center first:mt-0">
    <span className="rounded-full border border-line bg-surface/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-2 backdrop-blur">
      {label}
    </span>
  </div>
)

const Bubble = ({ msg, mine, first, last, group, name, intro, delay, onRetry }) => {
  // the entrance animation is decided once, when the bubble first mounts
  const [anim] = useState(intro)
  const time = formatTime(msg.createdAt)
  const shape = `rounded-2xl ${last ? (mine ? 'rounded-br-md' : 'rounded-bl-md') : ''}`
  const tone = mine
    ? 'bg-linear-to-br from-accent-1 to-accent-2 text-white shadow-md shadow-accent-1/20'
    : 'bg-surface text-ink shadow-xs ring-1 ring-line'
  const showName = group && !mine && first
  const lead = group && !mine
    ? (first ? <Avatar name={name} size="size-8" text="text-xs" /> : <span className="size-8 shrink-0" />)
    : null

  return (
    <div
      className={`flex items-end gap-2 ${mine ? 'justify-end' : 'justify-start'} ${first ? 'mt-3' : 'mt-0.5'} ${anim}`}
      style={anim ? { animationDelay: `${delay}ms` } : undefined}
    >
      {lead}
      <div className="max-w-[82%] md:max-w-[68%]">
        {showName && <p className={`mb-1 px-1 text-xs font-bold ${nameColor(name)}`}>{name}</p>}
        <div className={`${shape} ${tone} ${msg.isMedia ? 'p-1' : 'px-3.5 py-2'}`}>
          {msg.isMedia ? (
            <MediaMessage fileUrl={msg.fileUrl} fileType={msg.fileType} fileName={msg.fileName} mine={mine} time={time} />
          ) : (
            <>
              <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed [overflow-wrap:anywhere]">{msg.message}</p>
              <p className={`mt-0.5 text-right text-[11px] ${mine ? 'text-white' : 'text-ink-2'}`}>{time}</p>
            </>
          )}
        </div>
        {msg.failed && (
          <p role="alert" className="mt-1 flex items-center justify-end gap-1.5 text-xs font-semibold text-danger">
            <Icon name="alert" className="size-3.5" />
            Not sent.
            <button type="button" onClick={() => onRetry(msg)} className="px-1 py-1 font-bold underline">
              Retry
            </button>
          </p>
        )}
      </div>
    </div>
  )
}

// Scrollable thread. Mount it with key={conversation id} so each conversation starts fresh.
// `nameOf(senderId)` is only needed for group chats (sender names + avatars).
const MessageList = ({ messages, group = false, nameOf, onRetry }) => {
  const { user } = useAuth()
  const { scrollRef, contentRef, scrollToBottom } = useStickToBottom()
  const prevLength = useRef(0)
  const [settled, setSettled] = useState(false)

  // first batch → jump to the bottom; a new message → glide there
  useEffect(() => {
    scrollToBottom(prevLength.current > 0 && messages.length - prevLength.current <= 3)
    prevLength.current = messages.length
  }, [messages, scrollToBottom])

  // after the opening animation, bubbles that appear are "new messages"
  useEffect(() => {
    if (settled || messages.length === 0) return
    const t = setTimeout(() => setSettled(true), 700)
    return () => clearTimeout(t)
  }, [messages.length, settled])

  const from = Math.max(0, messages.length - 9)
  const items = []
  let prevDay = null

  messages.forEach((msg, i) => {
    const dk = dayKey(msg.createdAt)
    const newDay = dk !== prevDay
    if (newDay) items.push(<DayDivider key={`day-${dk}`} label={dayLabel(msg.createdAt)} />)

    const prev = messages[i - 1]
    const next = messages[i + 1]
    const mine = msg.senderId === user?.id
    const first = newDay || !prev || prev.senderId !== msg.senderId
    const last = !next || next.senderId !== msg.senderId || dayKey(next.createdAt) !== dk

    items.push(
      <Bubble
        key={msg.id != null ? `m${msg.id}` : `t${i}`}
        msg={msg}
        mine={mine}
        first={first}
        last={last}
        group={group}
        name={mine ? user?.name : nameOf?.(msg.senderId)}
        intro={settled ? 'animate-pop' : i >= from ? 'animate-rise' : ''}
        delay={settled ? 0 : (i - from) * 45}
        onRetry={onRetry}
      />
    )
    prevDay = dk
  })

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto overscroll-contain bg-[radial-gradient(circle_at_1px_1px,var(--dot)_1px,transparent_0)] bg-[length:22px_22px] px-3 py-4 md:px-6 md:py-6"
    >
      {/* busy while the history loads, so only later messages are announced */}
      <div
        ref={contentRef}
        role="log"
        aria-label="Messages"
        aria-busy={messages.length > 0 && !settled}
        className="mx-auto flex min-h-full w-full max-w-3xl flex-col">
        {messages.length === 0 ? (
          <div className="my-auto animate-rise text-center text-ink-2">
            <span className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
              <Icon name="chat" className="size-7" />
            </span>
            <p className="font-semibold text-ink">No messages yet.</p>
            <p className="text-sm">Say hello!</p>
          </div>
        ) : items}
      </div>
    </div>
  )
}

export default MessageList
