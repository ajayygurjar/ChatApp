import { useId, useState } from 'react'
import Icon from '../ui/Icon'

// Labelled input with a leading icon. `reveal` adds a show / hide toggle (for passwords).
const Field = ({ label, icon, type = 'text', reveal = false, error, ...inputProps }) => {
  const [shown, setShown] = useState(false)
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">{label}</label>
      <span className="group relative block">
        <span className="pointer-events-none absolute inset-y-0 left-0 grid w-12 place-items-center text-ink-3 transition-colors group-focus-within:text-accent-ink">
          <Icon name={icon} className="size-[18px]" />
        </span>
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          type={reveal && shown ? 'text' : type}
          className={`h-12 w-full rounded-xl border ${error ? 'border-danger focus:border-danger' : 'border-control focus:border-accent-1'} bg-surface-2/60 pl-12 ${reveal ? 'pr-12' : 'pr-4'} text-base text-ink outline-hidden transition placeholder:text-ink-3 focus:bg-surface focus:ring-4 focus:ring-accent-1/15 sm:text-[15px]`}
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
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-danger">
          <Icon name="alert" className="size-4" />
          {error}
        </p>
      )}
    </div>
  )
}

export default Field
