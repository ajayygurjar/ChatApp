// Stable name → colour mapping, so each person keeps the same avatar / name colour everywhere.
// Class names are kept as full literal strings (not built dynamically) so Tailwind can detect them.
const AVATAR_GRADIENTS = [
  'from-indigo-600 to-violet-600',
  'from-sky-700 to-cyan-600',
  'from-rose-600 to-pink-600',
  'from-amber-700 to-orange-700',
  'from-emerald-700 to-teal-600',
  'from-purple-700 to-fuchsia-600',
  'from-blue-700 to-indigo-600',
  'from-slate-600 to-slate-800',
]

const NAME_COLORS = [
  'text-rose-600 dark:text-rose-400',
  'text-sky-700 dark:text-sky-400',
  'text-amber-700 dark:text-amber-400',
  'text-emerald-700 dark:text-emerald-400',
  'text-fuchsia-700 dark:text-fuchsia-400',
  'text-indigo-600 dark:text-indigo-400',
]

// FNV-1a + avalanche, so low bits are well distributed
const hash = (str) => {
  let h = (2166136261 ^ 962) >>> 0
  for (const ch of String(str)) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619) >>> 0
  }
  h ^= h >>> 16
  h = Math.imul(h, 2246822507) >>> 0
  h ^= h >>> 13
  h = Math.imul(h, 3266489909) >>> 0
  h ^= h >>> 16
  return h >>> 0
}

export const avatarGradient = (name = '') => AVATAR_GRADIENTS[hash(name) % AVATAR_GRADIENTS.length]
export const nameColor = (name = '') => NAME_COLORS[hash(name) % NAME_COLORS.length]
