import { useId, useLayoutEffect, useRef } from 'react'
import Icon from './Icon'

// Centered modal on desktop, bottom sheet on phones. showModal() keeps focus inside and handles Escape.
// Focus starts on [data-autofocus] or the first input, and goes back to the opener on close.
const Modal = ({ title, description, onClose, children }) => {
  const ref = useRef(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    dialog.querySelector('[data-autofocus], input')?.focus()

    return () => {
      dialog.close()
      opener?.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className="m-0 mt-auto w-full max-w-md animate-sheet overscroll-contain rounded-t-3xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-sm max-md:max-w-full md:m-auto md:rounded-3xl"
    >
      <div className="p-5 md:p-6 [padding-bottom:max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line md:hidden" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight">{title}</h2>
            <p className="mt-0.5 text-sm text-ink-2">{description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90"
          >
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export default Modal
