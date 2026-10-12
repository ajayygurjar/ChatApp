import Spinner from '../ui/Spinner'

const SubmitButton = ({ loading, loadingText, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-accent-1 to-accent-2 text-[15px] font-semibold text-white shadow-lg shadow-accent-1/30 transition hover:brightness-110 hover:shadow-xl active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-80"
  >
    {loading && <Spinner />}
    {loading ? loadingText : children}
  </button>
)

export default SubmitButton
