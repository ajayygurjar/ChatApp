import { useState } from 'react'
import Icon from '../ui/Icon'

// Labelled input with a leading icon. `reveal` adds a show / hide toggle (for passwords).
const Field = ({ label, icon, type = 'text', reveal = false, ...inputProps }) => {
  const [shown, setShown] = useState(false)

  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold">{label}</span>
      <span className="group relative block">
        <span className="pointer-events-none absolute inset-y-0 left-0 grid w-12 place-items-center text-ink-3 transition-colors group-focus-within:text-accent-ink">
          <Icon name={icon} className="size-[18px]" />
        </span>
        <input
          type={reveal && shown ? 'text' : type}
          className={`h-12 w-full rounded-xl border border-line bg-surface-2/60 pl-12 ${reveal ? 'pr-12' : 'pr-4'} text-base text-ink outline-hidden transition placeholder:text-ink-3 hover:border-ink-3/50 focus:border-accent-1 focus:bg-surface focus:ring-4 focus:ring-accent-1/15 sm:text-[15px]`}
          {...inputProps}
        />
        {reveal && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-1 my-auto grid size-10 place-items-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90"
          >
            <Icon name={shown ? 'eyeOff' : 'eye'} className="size-[18px]" />
          </button>
        )}
      </span>
    </label>
  )
}

export default Field
