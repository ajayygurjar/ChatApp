import { useChat } from '../../context/ChatContext'
import Modal from '../ui/Modal'
import NewChatForm from './NewChatForm'
import JoinGroupForm from './JoinGroupForm'

// The "+" dialog: a centered modal on desktop, a bottom sheet on phones.
// It surfaces the same two forms that live in the empty states, so they stay reachable mid-conversation.
const NewChatSheet = () => {
  const { sheet, setSheet } = useChat()

  if (!sheet) return null

  const isChat = sheet === 'chat'
  const close = () => setSheet(null)

  return (
    <Modal
      title={isChat ? 'Chat by email' : 'Join or create a group'}
      description={isChat ? 'Enter the email of someone on ChatApp.' : 'Use an existing group name, or create a new one.'}
      onClose={close}
    >
      {isChat ? <NewChatForm onDone={close} /> : <JoinGroupForm onDone={close} />}
    </Modal>
  )
}

export default NewChatSheet
