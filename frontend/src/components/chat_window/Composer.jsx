import { useRef } from 'react'
import Icon from '../ui/Icon'
import Spinner from '../ui/Spinner'

// Message box shared by personal + group chat: attach, text, send.
const Composer = ({ value, onChange, onSubmit, placeholder, uploading = false, sending = false, error, onFileChange }) => {
  const fileInputRef = useRef(null)

  return (
    <form
      onSubmit={onSubmit}
      className="shrink-0 px-3 pb-3 pt-1 md:px-6 md:pb-5 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]"
    >
      {error && (
        <p role="alert" className="mx-auto mb-2 flex max-w-3xl items-center gap-1.5 text-[13px] font-medium text-danger">
          <Icon name="alert" className="size-4" />
          {error}
        </p>
      )}

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*,video/*,application/pdf"
        onChange={onFileChange}
      />

      <div className="mx-auto flex max-w-3xl items-center gap-1.5 rounded-[26px] border border-control bg-surface p-1.5 shadow-lg shadow-black/5 transition focus-within:border-accent-1 focus-within:ring-4 focus-within:ring-accent-1/30">
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          disabled={uploading}
          aria-label="Attach file"
          title="Attach file"
          className="grid size-11 shrink-0 place-items-center rounded-full text-ink-2 transition hover:bg-surface-2 hover:text-ink active:scale-90"
        >
          {uploading ? <Spinner /> : <Icon name="clip" />}
        </button>

        <input
          name="message"
          aria-label={placeholder}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-1.5 py-2.5 text-base outline-hidden placeholder:text-ink-3 md:text-[15px]"
        />

        <button
          type="submit"
          disabled={!value.trim() || sending}
          aria-label="Send"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-accent-1 to-accent-2 text-white shadow-md shadow-accent-1/30 transition duration-200 hover:brightness-110 active:scale-90 disabled:scale-90 disabled:opacity-35 disabled:shadow-none disabled:hover:brightness-100"
        >
          {sending ? <Spinner className="size-[18px]" /> : <Icon name="send" className="size-[18px]" />}
        </button>
      </div>
    </form>
  )
}

export default Composer
