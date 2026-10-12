import { useChat } from '../../context/ChatContext'
import Icon from '../ui/Icon'

// Top bar of a conversation. `lead` = avatar / group tile, `subtitle` = status line, `action` = right-hand button.
// The back arrow only shows on phones, where the list and the chat are separate panes.
const ChatHeader = ({ lead, title, subtitle, action }) => {
  const { setView } = useChat()

  return (
    <header className="flex h-[68px] shrink-0 items-center gap-3 border-b border-line bg-surface/80 px-2 backdrop-blur-xl md:px-5">
      <button
        type="button"
        onClick={() => setView('list')}
        aria-label="Back to chats"
        className="grid size-10 shrink-0 place-items-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90 md:hidden"
      >
        <Icon name="back" className="size-6" />
      </button>
      {lead}
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-[15px] font-bold leading-tight">{title}</h2>
        {subtitle}
      </div>
      {action}
    </header>
  )
}

export default ChatHeader
