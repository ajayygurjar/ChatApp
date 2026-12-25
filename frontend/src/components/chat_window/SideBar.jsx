import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useChat } from '../../context/ChatContext'
import { useTheme } from '../../context/themeContext'
import API from '../../utils/Api'
import { Avatar, GroupTile, Logo } from '../ui/Avatar'
import Icon from '../ui/Icon'

const SHIMMER = 'bg-[linear-gradient(90deg,var(--surface-2)_25%,var(--line)_50%,var(--surface-2)_75%)] bg-[length:200%_100%] animate-shimmer'
const ICON_BTN = 'grid size-10 shrink-0 place-items-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90'
const GRAD_BTN = 'bg-linear-to-br from-accent-1 to-accent-2 text-white shadow-md shadow-accent-1/30 transition hover:brightness-110 active:scale-95'

const tabClass = (active) =>
    `relative z-10 flex items-center justify-center gap-2 rounded-xl py-2 transition-colors ${active ? 'text-accent-ink' : 'text-ink-2 hover:text-ink'}`

const EmptyList = ({ icon, title, sub }) => (
    <div className="grid animate-rise place-items-center px-6 py-12 text-center">
        <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-surface-2 text-ink-3">
            <Icon name={icon} className="size-6" />
        </span>
        <p className="text-sm font-semibold">{title}</p>
        {sub && <p className="mt-1 text-[13px] text-ink-2">{sub}</p>}
    </div>
)

const SkeletonList = () => (
    <ul className="space-y-1" aria-busy="true" aria-label="Loading users">
        {['w-2/5', 'w-1/2', 'w-1/3', 'w-3/5', 'w-2/5', 'w-1/2'].map((w, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-2.5">
                <span className={`size-11 rounded-full ${SHIMMER}`} />
                <span className="flex-1 space-y-2">
                    <span className={`block h-3 ${w} rounded-full ${SHIMMER}`} />
                    <span className={`block h-2.5 w-3/4 rounded-full ${SHIMMER}`} />
                </span>
            </li>
        ))}
    </ul>
)

const SideBar = () => {
    const { user, logout } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const { tab, switchTab, selectedUser, selectUser, joinedGroups, activeGroup, selectGroup, setSheet } = useChat()
    const navigate = useNavigate()

    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const { data } = await API.get('/users')
            setUsers(data)
        } catch (err) {
            console.error('Failed to load users', err)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const filtered = users
        .filter(u => u.id !== user?.id)
        .filter(u => u.name.toLowerCase().includes(search.toLowerCase()))

    return (
        <>
            {/* Brand */}
            <div className="flex items-center gap-3 px-4 pb-3 pt-4 md:pt-5">
                <Logo box="size-9" />
                <span className="text-lg font-extrabold tracking-tight">ChatApp</span>
            </div>

            {/* Tab Switcher */}
            <div className="px-4">
                <div role="group" aria-label="Chat type" className="relative grid grid-cols-2 rounded-2xl bg-surface-2 p-1 text-sm font-semibold">
                    <span
                        aria-hidden="true"
                        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-xl bg-surface shadow-sm ring-1 ring-line transition-transform duration-300 ease-out ${tab === 'group' ? 'translate-x-full' : ''}`}
                    />
                    <button type="button" aria-pressed={tab === 'personal'} onClick={() => switchTab('personal')} className={tabClass(tab === 'personal')}>
                        <Icon name="user" className="size-4" />
                        Personal
                    </button>
                    <button type="button" aria-pressed={tab === 'group'} onClick={() => switchTab('group')} className={tabClass(tab === 'group')}>
                        <Icon name="users" className="size-4" />
                        Group
                    </button>
                </div>
            </div>

            {/* Search + "+" (personal) / Join-Create (group) */}
            <div className="px-4 pb-2 pt-3">
                {tab === 'personal' ? (
                    <div className="flex h-11 items-center gap-2">
                        <label className="group relative min-w-0 flex-1">
                            <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-items-center text-ink-3 transition-colors group-focus-within:text-accent-ink">
                                <Icon name="search" className="size-4" />
                            </span>
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                type="search"
                                name="search"
                                autoComplete="off"
                                aria-label="Search users by name"
                                placeholder="Search users…"
                                className="h-11 w-full rounded-xl border border-control bg-surface-2 pl-10 pr-3 text-base outline-hidden transition placeholder:text-ink-3 focus:border-accent-1 focus:bg-surface focus:ring-4 focus:ring-accent-1/10 md:text-sm"
                            />
                        </label>
                        <button
                            type="button"
                            onClick={() => setSheet('chat')}
                            aria-label="Chat by email"
                            title="Chat by email"
                            className={`grid size-11 shrink-0 place-items-center rounded-xl ${GRAD_BTN}`}
                        >
                            <Icon name="plus" />
                        </button>
                    </div>
                ) : (
                    <div className="flex h-11 items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-ink-2">Your groups</p>
                        <button
                            type="button"
                            onClick={() => setSheet('group')}
                            className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold ${GRAD_BTN}`}
                        >
                            <Icon name="plus" className="size-4" />
                            Join / Create
                        </button>
                    </div>
                )}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto px-2 pb-2">
                {tab === 'personal' && (
                    loading ? <SkeletonList /> :
                    filtered.length === 0 ? <EmptyList icon="search" title="No users found" /> : (
                        <ul className="space-y-0.5">
                            {filtered.map((u, i) => {
                                const on = u.id === selectedUser?.id
                                return (
                                    <li key={u.id}>
                                        <button
                                            type="button"
                                            onClick={() => selectUser(u)}
                                            aria-current={on ? 'true' : undefined}
                                            style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
                                            className={`flex w-full animate-rise items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${on ? 'bg-accent-soft ring-1 ring-accent-1/25' : 'hover:bg-surface-2'}`}
                                        >
                                            <Avatar name={u.name} />
                                            <span className="min-w-0 flex-1">
                                                <span className={`block truncate text-[14.5px] font-semibold ${on ? 'text-accent-ink' : ''}`}>{u.name}</span>
                                                <span className="block truncate text-[12.5px] text-ink-2">{u.email}</span>
                                            </span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    )
                )}

                {tab === 'group' && (
                    joinedGroups.length === 0 ? (
                        <EmptyList icon="users" title="No groups yet." sub="Join or create one →" />
                    ) : (
                        <ul className="space-y-0.5">
                            {joinedGroups.map((group, i) => {
                                const on = group.name === activeGroup
                                return (
                                    <li key={group.id}>
                                        <button
                                            type="button"
                                            onClick={() => selectGroup(group.name)}
                                            aria-current={on ? 'true' : undefined}
                                            style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
                                            className={`flex w-full animate-rise items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${on ? 'bg-accent-soft ring-1 ring-accent-1/25' : 'hover:bg-surface-2'}`}
                                        >
                                            <GroupTile />
                                            <span className={`min-w-0 flex-1 truncate text-[14.5px] font-semibold ${on ? 'text-accent-ink' : ''}`}>{group.name}</span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    )
                )}
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3 border-t border-line bg-surface/60 p-3 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
                <Avatar name={user?.name} size="size-10" text="text-sm" />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{user?.name}</p>
                    <p className="truncate text-xs text-ink-2">{user?.email}</p>
                </div>
                <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode" className={ICON_BTN}>
                    <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
                </button>
                <button type="button" onClick={handleLogout} aria-label="Logout" title="Logout" className={`${ICON_BTN} hover:text-danger`}>
                    <Icon name="logout" />
                </button>
            </div>
        </>
    )
}

export default SideBar
