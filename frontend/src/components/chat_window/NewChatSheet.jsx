import { useEffect } from 'react'
import { useChat } from '../../context/ChatContext'
import Icon from '../ui/Icon'
import NewChatForm from './NewChatForm'
import JoinGroupForm from './JoinGroupForm'

// The "+" dialog: a centered modal on desktop, a bottom sheet on phones.
// It surfaces the same two forms that live in the empty states, so they stay reachable mid-conversation.
const NewChatSheet = () => {
  const { sheet, setSheet } = useChat()

  useEffect(() => {
    if (!sheet) return
    const onKey = (e) => { if (e.key === 'Escape') setSheet(null) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [sheet, setSheet])

  if (!sheet) return null

  const isChat = sheet === 'chat'
  const title = isChat ? 'Chat by email' : 'Join or create a group'
  const close = () => setSheet(null)

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
      className="fixed inset-0 z-50 flex animate-fade items-end justify-center bg-black/45 backdrop-blur-sm md:items-center md:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-md animate-sheet rounded-t-3xl border border-line bg-surface p-5 shadow-2xl md:rounded-3xl md:p-6 [padding-bottom:max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line md:hidden" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">{title}</h3>
            <p className="mt-0.5 text-sm text-ink-2">
              {isChat ? 'Enter the email of someone on ChatApp.' : 'Use an existing group name, or create a new one.'}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90"
          >
            <Icon name="x" />
          </button>
        </div>
        {isChat ? <NewChatForm onDone={close} autoFocus /> : <JoinGroupForm onDone={close} autoFocus />}
      </div>
    </div>
  )
}

export default NewChatSheet
