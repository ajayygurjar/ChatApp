import { ChatProvider, useChat } from '../context/ChatContext'
import useIsMobile from '../hooks/useIsMobile'
import SideBar from '../components/chat_window/SideBar'
import ChatWindow from '../components/chat_window/ChatWindow'
import GroupChat from '../components/chat_window/GroupChat'
import NewChatSheet from '../components/chat_window/NewChatSheet'

// md and up: sidebar + conversation side by side.
// Below md: one pane at a time — the list, or the open conversation (slides in, back arrow returns).
// `data-mode` re-points the accent colour (indigo personal / emerald group) — see index.css.
const ChatLayout = () => {
  const { tab, view } = useChat()
  const isMobile = useIsMobile()
  const chatOpen = view === 'chat'

  return (
    <div data-mode={tab} className="relative flex h-dvh overflow-hidden bg-canvas text-ink">
      <a
        href="#conversation"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:shadow-lg max-md:hidden"
      >
        Skip to conversation
      </a>
      <header className="sr-only">
        <h1>ChatApp</h1>
      </header>

      <aside
        aria-label="Conversations"
        inert={isMobile && chatOpen}
        className={`absolute inset-0 z-10 flex w-full flex-col bg-surface/85 backdrop-blur-xl transition duration-300 md:static md:z-auto md:w-[300px] md:shrink-0 md:translate-x-0 md:border-r md:border-line lg:w-[340px] ${chatOpen ? 'max-md:pointer-events-none max-md:-translate-x-1/3 max-md:opacity-0' : ''}`}
      >
        <SideBar />
      </aside>

      <main
        id="conversation"
        tabIndex={-1}
        inert={isMobile && !chatOpen}
        className={`absolute inset-0 z-20 flex min-w-0 flex-col bg-canvas transition-transform duration-300 ease-out md:static md:z-auto md:flex-1 md:translate-x-0 ${chatOpen ? '' : 'max-md:translate-x-full'}`}
      >
        {tab === 'personal' ? <ChatWindow /> : <GroupChat />}
      </main>

      <NewChatSheet />
    </div>
  )
}

const Chat = () => {
  return (
    <ChatProvider>
      <ChatLayout />
    </ChatProvider>
  )
}

export default Chat
