import Icon from './Icon'
import { avatarGradient } from '../../utils/avatar'

export const Avatar = ({ name = '?', size = 'size-11', text = 'text-[15px]' }) => (
  <span
    aria-hidden="true"
    className={`${size} ${text} grid shrink-0 place-items-center rounded-full bg-linear-to-br ${avatarGradient(name)} font-bold text-white shadow-sm ring-2 ring-surface`}
  >
    {name.trim().charAt(0).toUpperCase() || '?'}
  </span>
)

export const GroupTile = ({ size = 'size-11' }) => (
  <span
    aria-hidden="true"
    className={`${size} grid shrink-0 place-items-center rounded-2xl bg-linear-to-br from-emerald-700 to-cyan-700 text-white shadow-sm`}
  >
    <Icon name="hash" className="size-5" />
  </span>
)

export const Logo = ({ box = 'size-10' }) => (
  <span className={`grid ${box} place-items-center rounded-xl bg-linear-to-br from-accent-1 to-accent-2 text-white shadow-lg shadow-accent-1/30`}>
    <Icon name="chat" />
  </span>
)
