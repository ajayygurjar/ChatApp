// Shown in the main pane while nothing is selected (desktop; phones show the list instead).
const EmptyState = ({ title, subtitle, children }) => (
  <div className="relative grid flex-1 place-items-center overflow-hidden p-6">
    <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent-1/15 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-accent-2/10 blur-3xl" />

    <div className="relative w-full max-w-md animate-rise text-center">
      <div className="relative mx-auto mb-8 h-36 w-60" aria-hidden="true">
        <div className="absolute left-0 top-2 h-14 w-40 animate-float rounded-2xl rounded-bl-md bg-surface shadow-xl ring-1 ring-line">
          <span className="absolute left-4 top-4 h-2.5 w-24 rounded-full bg-surface-2" />
          <span className="absolute left-4 top-8 h-2.5 w-16 rounded-full bg-surface-2" />
        </div>
        <div className="absolute right-0 top-14 h-14 w-40 animate-float rounded-2xl rounded-br-md bg-linear-to-br from-accent-1 to-accent-2 shadow-xl [animation-delay:-3s]">
          <span className="absolute left-4 top-4 h-2.5 w-28 rounded-full bg-white/60" />
          <span className="absolute left-4 top-8 h-2.5 w-12 rounded-full bg-white/40" />
        </div>
        <div className="absolute bottom-0 left-6 size-9 animate-float rounded-full bg-linear-to-br from-amber-500 to-rose-500 shadow-lg [animation-delay:-5s]" />
      </div>

      <h2 className="text-2xl font-extrabold leading-tight tracking-tight">{title}</h2>
      <p className="mt-2 text-ink-2">{subtitle}</p>
      {children}
    </div>
  </div>
)

export default EmptyState
