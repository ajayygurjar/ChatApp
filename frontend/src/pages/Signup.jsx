import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../utils/Api'
import Icon from '../components/ui/Icon'
import AuthLayout from '../components/auth/AuthLayout'
import Field from '../components/auth/Field'
import SubmitButton from '../components/auth/SubmitButton'
import fieldErrors from '../utils/fieldErrors'

const Signup = () => {
  const navigate = useNavigate()
  const { login, user } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to="/chat" />

  const validate = (form) => {
    const next = fieldErrors(form)
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) form.elements[first].focus()
    return !first
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate(e.currentTarget)) return
    setLoading(true)
    setError('')

    try {
      const { data } = await API.post('/auth/signup', { name, email, phone, password })
      login(data.user, data.token)
      navigate('/chat')
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const passwordOk = password.length >= 6

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join and start chatting"
      error={error}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-accent-ink hover:underline">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <Field
          label="Name"
          icon="user"
          type="text"
          name="name"
          error={errors.name}
          placeholder="yourname"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Field
          label="Email"
          icon="mail"
          type="email"
          name="email"
          error={errors.email}
          spellCheck={false}
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Field
          label="Phone"
          icon="phone"
          type="tel"
          name="phone"
          error={errors.phone}
          placeholder="Enter phone number…"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <div>
          <Field
            label="Password"
            icon="lock"
            type="password"
            reveal
            name="password"
            error={errors.password}
            placeholder="Min. 6 characters"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <p className={`mt-1.5 flex items-center gap-1.5 text-xs transition-colors ${passwordOk ? 'text-ok' : 'text-ink-2'}`}>
            <Icon name="check" className={`size-3.5 transition ${passwordOk ? '' : 'opacity-40'}`} />
            At least 6 characters
          </p>
        </div>
        <SubmitButton loading={loading} loadingText="Creating…">Create Account</SubmitButton>
      </form>
    </AuthLayout>
  )
}

export default Signup
