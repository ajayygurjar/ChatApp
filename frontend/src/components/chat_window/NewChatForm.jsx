import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useChat } from '../../context/ChatContext'
import API from '../../utils/Api'
import Icon from '../ui/Icon'

// "Chat by email": finds the user and opens the conversation. Joining the socket room and loading
// the messages is handled by ChatWindow once `selectedUser` changes.
const NewChatForm = ({ onDone, autoFocus = false }) => {
  const { user } = useAuth()
  const { selectUser } = useChat()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setError('')

    try {
      const { data: users } = await API.get('/users')
      const target = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase())

      if (!target) {
        setError('No user found with that email')
        return
      }

      if (target.id === user.id) {
        setError("You can't chat with yourself")
        return
      }

      setEmail('')
      selectUser(target)
      onDone?.()
    } catch {
      setError('Something went wrong')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 text-left">
      <div className="flex items-stretch gap-2">
        <label className="group relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-0 grid w-11 place-items-center text-ink-3 transition-colors group-focus-within:text-accent-ink">
            <Icon name="mail" className="size-[18px]" />
          </span>
          <input
            type="email"
            name="email"
            autoComplete="off"
            spellCheck={false}
            aria-label="User email"
            aria-describedby={error ? 'new-chat-error' : undefined}
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (error) setError('') }}
            placeholder="Enter user email…"
            autoFocus={autoFocus}
            aria-invalid={!!error}
            className={`h-12 w-full rounded-xl border ${error ? 'border-danger ring-4 ring-danger/10' : 'border-control'} bg-surface pl-11 pr-3 text-base outline-hidden transition placeholder:text-ink-3 focus:border-accent-1 focus:ring-4 focus:ring-accent-1/15 sm:text-[15px]`}
          />
        </label>
        <button
          type="submit"
          className="h-12 shrink-0 rounded-xl bg-linear-to-br from-accent-1 to-accent-2 px-5 text-[15px] font-semibold text-white shadow-md shadow-accent-1/30 transition hover:brightness-110 active:scale-95"
        >
          Join Room
        </button>
      </div>
      {error && (
        <p id="new-chat-error" role="alert" className="mt-2 flex animate-rise items-center gap-1.5 text-[13px] font-medium text-danger">
          <Icon name="alert" className="size-4" />
          {error}
        </p>
      )}
    </form>
  )
}

export default NewChatForm
