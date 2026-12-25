import { useState } from 'react'
import { useChat } from '../../context/ChatContext'
import Icon from '../ui/Icon'
import Spinner from '../ui/Spinner'

// "Join / Create" a group by name (same behaviour as before: joinGroup() then join the socket room).
const JoinGroupForm = ({ onDone, autoFocus = false }) => {
  const { socket, joinGroup } = useChat()
  const [groupInput, setGroupInput] = useState('')
  const [joining, setJoining] = useState(false)

  const handleJoinGroup = async (e) => {
    e.preventDefault()
    if (!groupInput.trim() || !socket) return
    setJoining(true)
    try {
      const group = await joinGroup(groupInput.trim())
      if (group) {
        socket.emit('join_group', group.name)
      }
      setGroupInput('')
      onDone?.()
    } finally {
      setJoining(false)
    }
  }

  return (
    <form onSubmit={handleJoinGroup} className="mt-7 text-left">
      <div className="flex items-stretch gap-2">
        <label className="group relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-0 grid w-11 place-items-center text-ink-3 transition-colors group-focus-within:text-accent-ink">
            <Icon name="hash" className="size-[18px]" />
          </span>
          <input
            name="group"
            autoComplete="off"
            aria-label="Group name"
            value={groupInput}
            onChange={(e) => setGroupInput(e.target.value)}
            placeholder="Enter group name…"
            autoFocus={autoFocus}
            className="h-12 w-full rounded-xl border border-control bg-surface pl-11 pr-3 text-base outline-hidden transition placeholder:text-ink-3 focus:border-accent-1 focus:ring-4 focus:ring-accent-1/15 sm:text-[15px]"
          />
        </label>
        <button
          type="submit"
          disabled={joining}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-linear-to-br from-accent-1 to-accent-2 px-5 text-[15px] font-semibold text-white shadow-md shadow-accent-1/30 transition hover:brightness-110 active:scale-95 disabled:opacity-70"
        >
          {joining && <Spinner className="size-4" />}
          Join / Create
        </button>
      </div>
      <p className="mt-2 text-[13px] text-ink-2">Share the name with others so they can join</p>
    </form>
  )
}

export default JoinGroupForm
