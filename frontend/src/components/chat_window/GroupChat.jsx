import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useChat } from '../../context/ChatContext'
import API from '../../utils/Api'
import { GroupTile } from '../ui/Avatar'
import Icon from '../ui/Icon'
import ChatHeader from './ChatHeader'
import MessageList from './MessageList'
import Composer from './Composer'
import EmptyState from './EmptyState'
import JoinGroupForm from './JoinGroupForm'
import Modal from '../ui/Modal'

const GroupChat = () => {
    const { user } = useAuth()
    const { socket, activeGroup, leaveGroup } = useChat()

    const [messages, setMessages] = useState([])
    const [text, setText] = useState('')
    const [users, setUsers] = useState({})
    const [uploading, setUploading] = useState(false)
    const [uploadError, setUploadError] = useState('')
    const [confirmLeave, setConfirmLeave] = useState(false)

    useEffect(() => {
        API.get('/users').then(({ data }) => {
            const map = {}
            data.forEach(u => { map[u.id] = u.name })
            setUsers(map)
        }).catch(console.error)
    }, [])

    useEffect(() => {
        if (!activeGroup) return
        setMessages([])
        setUploadError('')
        setConfirmLeave(false)
        fetchGroupMessages()
    }, [activeGroup])

    const fetchGroupMessages = async () => {
        try {
            const { data } = await API.get(`/messages/group/${activeGroup}`)
            setMessages(data)
        } catch (err) {
            console.error('Failed to fetch group messages', err)
        }
    }

    useEffect(() => {
        if (!socket) return
        const handler = (msg) => {
            if (msg.groupId === activeGroup && msg.senderId !== user?.id) {
                setMessages(prev => [...prev, msg])
            }
        }
        socket.on('group_message', handler)
        return () => socket.off('group_message', handler)
    }, [socket, activeGroup, user?.id])

    const handleLeaveGroup = async () => {
        setConfirmLeave(false)
        if (!activeGroup || !socket) return
        socket.emit('leave_group', activeGroup)
        await leaveGroup(activeGroup)
    }

    const saveMessage = async ({ groupId, message }) => {
        try {
            await API.post('/messages/group/send', { groupId, message })
            return true
        } catch (err) {
            console.error('Failed to save group message', err)
            return false
        }
    }

    const markFailed = (clientId, failed) =>
        setMessages(prev => prev.map(m => (m.clientId === clientId ? { ...m, failed } : m)))

    const retryMessage = async (msg) => {
        markFailed(msg.clientId, false)
        if (!(await saveMessage(msg))) markFailed(msg.clientId, true)
    }

    const sendMessage = async (e) => {
        e.preventDefault()
        if (!text.trim() || !activeGroup) return

        const optimistic = {
            clientId: `${Date.now()}-${Math.random()}`,
            groupId: activeGroup,
            senderId: user.id,
            message: text.trim(),
            createdAt: new Date().toISOString(),
        }
        setMessages(prev => [...prev, optimistic])
        setText('')

        if (!(await saveMessage(optimistic))) markFailed(optimistic.clientId, true)
    }

    const handleFileUpload = async (e) => {
        const file = e.target.files[0]
        if (!file || !activeGroup) return

        setUploading(true)
        setUploadError('')
        try {
            const formData = new FormData()
            formData.append('file', file)
            formData.append('groupId', activeGroup)
            formData.append('type', 'group')

            const { data } = await API.post('/media/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })

            setMessages(prev => [...prev, {
                groupId: activeGroup,
                senderId: user.id,
                fileUrl: data.fileUrl,
                fileType: file.type,
                fileName: file.name,
                isMedia: true,
                createdAt: new Date().toISOString(),
            }])
        } catch (err) {
            console.error('Upload failed:', err)
            setUploadError('Upload failed. Check your connection and attach the file again.')
        } finally {
            setUploading(false)
            e.target.value = ''
        }
    }

    if (!activeGroup) {
        return (
            <EmptyState title="Group Chat" subtitle="Create or join a group">
                <JoinGroupForm />
            </EmptyState>
        )
    }

    return (
        <>
            <ChatHeader
                lead={<GroupTile size="size-10" />}
                title={activeGroup}
                subtitle={<p className="mt-0.5 text-xs font-medium text-ink-2">Group Chat</p>}
                action={
                    <button
                        type="button"
                        onClick={() => setConfirmLeave(true)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-[13px] font-semibold text-danger transition hover:bg-danger/10 active:scale-95"
                    >
                        <Icon name="logout" className="size-4" />
                        Leave
                    </button>
                }
            />

            <MessageList
                key={activeGroup}
                messages={messages}
                group
                nameOf={(id) => users[id] || 'Unknown'}
                onRetry={retryMessage}
            />

            <Composer
                value={text}
                onChange={e => setText(e.target.value)}
                onSubmit={sendMessage}
                placeholder={`Message #${activeGroup}…`}
                uploading={uploading}
                error={uploadError}
                onFileChange={handleFileUpload}
            />

            {confirmLeave && (
                <Modal
                    title={`Leave #${activeGroup}?`}
                    description="You will stop receiving messages from this group. You can rejoin later using its name."
                    onClose={() => setConfirmLeave(false)}
                >
                    <div className="mt-6 flex justify-end gap-2">
                        <button
                            type="button"
                            data-autofocus
                            onClick={() => setConfirmLeave(false)}
                            className="h-11 rounded-xl border border-control px-5 text-[15px] font-semibold transition hover:bg-surface-2"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleLeaveGroup}
                            className="h-11 rounded-xl bg-danger px-5 text-[15px] font-semibold text-white transition hover:brightness-110 dark:text-canvas"
                        >
                            Leave Group
                        </button>
                    </div>
                </Modal>
            )}
        </>
    )
}

export default GroupChat
