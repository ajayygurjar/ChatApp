import { useState, useEffect, useRef, useCallback } from 'react'
import API from '../../utils/Api'
import generateRoomId from '../../utils/roomId'
import { useAuth } from '../../context/AuthContext'
import { useChat } from '../../context/ChatContext'
import { Avatar } from '../ui/Avatar'
import ChatHeader from './ChatHeader'
import MessageList from './MessageList'
import AiChips from './AiChips'
import Composer from './Composer'
import EmptyState from './EmptyState'
import NewChatForm from './NewChatForm'

const useDebounce = (fn, delay) => {
  const timer = useRef(null)
  return useCallback((...args) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => fn(...args), delay)
  }, [fn, delay])
}

const ChatWindow = () => {
  const { user } = useAuth()
  const { socket, selectedUser } = useChat()

  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [connected, setConnected] = useState(false)
  const [roomId, setRoomId] = useState(null)
  const [suggestions, setSuggestions] = useState([])
  const [smartReplies, setSmartReplies] = useState([])
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)

  const receiverRef = useRef(selectedUser)

  useEffect(() => {
    receiverRef.current = selectedUser
  }, [selectedUser])

  useEffect(() => {
    if (!socket) return

    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))
    socket.on('connect_error', () => setConnected(false))
    setConnected(socket.connected)

    const handleIncoming = (msg) => {
      const currentReceiver = receiverRef.current
      if (!currentReceiver) return

      const isRelevant =
        msg.senderId === currentReceiver.id ||
        msg.receiverId === currentReceiver.id

      if (isRelevant && msg.senderId !== user?.id) {
        setMessages(prev => [...prev, msg])
        if (msg.message) fetchSmartReplies(msg.message)
      }
    }

    socket.on('newMessage', handleIncoming)
    socket.on('new_message', handleIncoming)

    return () => {
      socket.off('connect')
      socket.off('disconnect')
      socket.off('connect_error')
      socket.off('newMessage', handleIncoming)
      socket.off('new_message', handleIncoming)
    }
  }, [socket, user?.id])

  useEffect(() => {
    if (!selectedUser?.email || !user?.email || !socket) return

    const rid = generateRoomId(user.email, selectedUser.email)
    setRoomId(rid)
    socket.emit('join_room', rid)

    setMessages([])
    setSuggestions([])
    setSmartReplies([])
    setUploadError('')
    fetchMessages()
  }, [selectedUser?.id])

  const fetchMessages = async () => {
    try {
      const { data } = await API.get(`/messages/${selectedUser.id}`)
      setMessages(data)

      const lastReceived = [...data].reverse().find(m => m.senderId !== user?.id)
      if (lastReceived?.message) fetchSmartReplies(lastReceived.message)
    } catch (err) {
      console.error('Failed to fetch messages', err)
    }
  }

  const fetchSuggestions = async (inputText) => {
    if (inputText.length < 3) {
      setSuggestions([])
      return
    }

    setLoadingSuggestions(true)
    try {
      const { data } = await API.post('/ai/suggestions', { text: inputText })
      setSuggestions(data.suggestions || [])
    } catch {
      setSuggestions([])
    } finally {
      setLoadingSuggestions(false)
    }
  }

  const fetchSmartReplies = async (message) => {
    try {
      const { data } = await API.post('/ai/smart-replies', { message })
      setSmartReplies(data.replies || [])
    } catch (err) {
      console.error('Smart replies error:', err)
    }
  }

  const debouncedFetchSuggestions = useDebounce(fetchSuggestions, 1500)

  const handleTextChange = (e) => {
    const val = e.target.value
    setText(val)

    if (val.trim()) debouncedFetchSuggestions(val)
    else setSuggestions([])
  }

  const saveMessage = async ({ receiverId, message }) => {
    try {
      await API.post('/messages/send', { receiverId, message })
      return true
    } catch (err) {
      console.error('Failed to save to DB:', err)
      return false
    }
  }

  const retryMessage = async (msg) => {
    const mark = (failed) =>
      setMessages(prev => prev.map(m => (m.clientId === msg.clientId ? { ...m, failed } : m)))

    mark(false)
    if (!(await saveMessage(msg))) mark(true)
  }

  const sendMessage = async (e, overrideText) => {
    if (e) e.preventDefault()

    const msgText = overrideText || text
    if (!msgText.trim() || !selectedUser || !roomId) return

    setSending(true)
    setSuggestions([])
    setSmartReplies([])

    const msgPayload = {
      roomId,
      receiverId: selectedUser.id,
      message: msgText.trim(),
      senderId: user.id,
      createdAt: new Date().toISOString(),
    }

    socket.emit('new_message', msgPayload)

    const saved = await saveMessage(msgPayload)

    setMessages(prev => [...prev, { ...msgPayload, clientId: `${Date.now()}-${Math.random()}`, failed: !saved }])
    setText('')
    setSending(false)
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file || !selectedUser) return

    setUploading(true)
    setUploadError('')

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('receiverId', selectedUser.id)
      formData.append('type', 'personal')

      const { data } = await API.post('/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setMessages(prev => [...prev, {
        senderId: user.id,
        receiverId: selectedUser.id,
        fileUrl: data.fileUrl,
        fileType: file.type,
        fileName: file.name,
        isMedia: true,
        createdAt: new Date().toISOString(),
      }])
    } catch {
      setUploadError('Upload failed. Check your connection and attach the file again.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  if (!selectedUser) {
    return (
      <EmptyState
        title="Select a user or enter their email to chat"
        subtitle="Pick someone from the list, or start a room with an email address."
      >
        <NewChatForm />
      </EmptyState>
    )
  }

  return (
    <>
      <ChatHeader
        lead={<Avatar name={selectedUser.name} size="size-10" text="text-sm" />}
        title={selectedUser.name}
        subtitle={
          <p className={`mt-0.5 flex items-center gap-1.5 text-xs font-semibold ${connected ? 'text-ok' : 'text-warn'}`}>
            <span className={`size-2 rounded-full ${connected ? 'animate-pulse-ring bg-ok' : 'animate-pulse bg-warn'}`} />
            {connected ? 'Connected' : 'Connecting…'}
          </p>
        }
      />

      <MessageList key={selectedUser.id} messages={messages} onRetry={retryMessage} />

      <AiChips
        smartReplies={smartReplies}
        onSmartReply={(reply) => sendMessage(null, reply)}
        suggestions={suggestions}
        loading={loadingSuggestions}
        onSuggestion={(s) => {
          setText(text + ' ' + s)
          setSuggestions([])
        }}
      />

      <Composer
        value={text}
        onChange={handleTextChange}
        onSubmit={sendMessage}
        placeholder={`Message ${selectedUser.name}…`}
        uploading={uploading}
        sending={sending}
        error={uploadError}
        onFileChange={handleFileUpload}
      />
    </>
  )
}

export default ChatWindow
