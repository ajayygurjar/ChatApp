import Icon from '../ui/Icon'
import { Logo } from '../ui/Avatar'

// Decorative preview of the app on the brand panel (purely illustrative).
const BrandPreview = () => (
  <div className="relative mx-auto w-full max-w-sm select-none" aria-hidden="true">
    <div className="animate-float w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/95 px-4 py-2.5 text-[14px] font-medium text-slate-800 shadow-xl">
      Did you see the new designs?
    </div>
    <div className="animate-float ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/20 px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/30 backdrop-blur [animation-delay:-2s]">
      Just opened them — love the onboarding flow.
    </div>
    <div className="animate-float mt-3 flex w-fit items-center gap-3 rounded-2xl bg-white/95 p-2 pr-4 shadow-xl [animation-delay:-4s]">
      <span className="grid size-11 place-items-center rounded-xl bg-rose-100 text-rose-600">
        <Icon name="file" />
      </span>
      <span className="text-left">
        <span className="block text-[13px] font-semibold text-slate-800">Design-spec-v2.pdf</span>
        <span className="block text-xs text-slate-500">PDF document</span>
      </span>
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-white/80">
        <Icon name="sparkle" className="size-3.5" />
        Smart replies
      </span>
      <span className="rounded-full border border-white/40 bg-white/15 px-3 py-1 text-[13px] font-medium text-white backdrop-blur">Sounds good!</span>
      <span className="rounded-full border border-white/40 bg-white/15 px-3 py-1 text-[13px] font-medium text-white backdrop-blur">Let me check</span>
    </div>
  </div>
)

const BrandPanel = () => (
  <aside className="relative hidden overflow-hidden bg-linear-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
    <div className="pointer-events-none absolute -left-24 -top-24 size-96 animate-float rounded-full bg-white/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-32 -right-24 size-[28rem] animate-float rounded-full bg-fuchsia-400/30 blur-3xl [animation-delay:-3s]" />
    <div className="relative flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
        <Icon name="chat" />
      </span>
      <span className="text-xl font-extrabold tracking-tight">ChatApp</span>
    </div>
    <div className="relative"><BrandPreview /></div>
    <div className="relative">
      <h2 className="text-[40px] font-extrabold leading-[1.1] tracking-tight">
        Chat one-on-one<br />or with your group.
      </h2>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/80">
        Share images, videos and PDFs, and get AI-powered reply suggestions as you type.
      </p>
    </div>
  </aside>
)

// Shared shell for Login + Signup: brand panel on desktop, stacked card on phones.
const AuthLayout = ({ title, subtitle, error, footer, children }) => (
  <main className="relative grid min-h-dvh bg-canvas lg:grid-cols-[1.05fr_1fr]">
    <BrandPanel />

    <section className="relative flex items-center justify-center overflow-hidden px-5 py-10 sm:px-8">
      <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-accent-1/20 blur-3xl lg:hidden" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-accent-2/15 blur-3xl lg:hidden" />

      <div className="relative w-full max-w-md animate-rise">
        <div className="mb-7 flex items-center gap-3 lg:hidden">
          <Logo />
          <span className="text-xl font-extrabold tracking-tight">ChatApp</span>
        </div>

        <div className="rounded-3xl border border-line bg-surface/85 p-6 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-8">
          <h1 className="text-[26px] font-extrabold tracking-tight">{title}</h1>
          <p className="mt-1 text-ink-2">{subtitle}</p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex animate-shake items-start gap-2.5 rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-3 text-sm font-medium text-danger"
            >
              <Icon name="alert" className="mt-px size-[18px]" />
              <span>{error}</span>
            </div>
          )}

          {children}
        </div>

        <p className="mt-6 text-center text-sm text-ink-2">{footer}</p>
      </div>
    </section>
  </main>
)

export default AuthLayout
