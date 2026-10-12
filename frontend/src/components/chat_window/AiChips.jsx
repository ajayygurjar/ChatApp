import Icon from '../ui/Icon'

const SHIMMER = 'bg-[linear-gradient(90deg,var(--surface-2)_25%,var(--line)_50%,var(--surface-2)_75%)] bg-[length:200%_100%] animate-shimmer'
const ROW = 'flex items-center gap-2 overflow-x-auto px-3 pb-2 md:px-6 [scrollbar-width:none]'

const Label = ({ children }) => (
  <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-accent-ink">
    <Icon name="sparkle" className="size-3.5" />
    {children}
  </span>
)

// AI rows above the composer (personal chat): smart replies to the last message, and completions while typing.
const AiChips = ({ smartReplies, onSmartReply, suggestions, loading, onSuggestion }) => {
  const showSuggestions = loading || suggestions.length > 0
  if (smartReplies.length === 0 && !showSuggestions) return null

  return (
    <div className="shrink-0">
      {smartReplies.length > 0 && (
        <div className={ROW}>
          <Label>Smart replies</Label>
          {smartReplies.map((reply, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSmartReply(reply)}
              style={{ animationDelay: `${i * 70}ms` }}
              className="shrink-0 animate-pop rounded-full border border-accent-1/30 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-accent-ink shadow-xs transition hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-md active:scale-95"
            >
              {reply}
            </button>
          ))}
        </div>
      )}

      {showSuggestions && (
        <div className={ROW} aria-busy={loading}>
          <Label>Suggestions</Label>
          {loading
            ? ['w-20', 'w-28', 'w-24'].map((w) => <span key={w} className={`h-8 ${w} shrink-0 rounded-full ${SHIMMER}`} />)
            : suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onSuggestion(s)}
                  style={{ animationDelay: `${i * 70}ms` }}
                  className="shrink-0 animate-pop rounded-full bg-surface-2 px-3.5 py-1.5 text-[13px] font-medium text-ink transition hover:-translate-y-0.5 hover:bg-accent-soft hover:text-accent-ink active:scale-95"
                >
                  <span className="mr-1 text-ink-3">+</span>
                  {s}
                </button>
              ))}
        </div>
      )}
    </div>
  )
}

export default AiChips
