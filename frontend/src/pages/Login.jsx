import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../utils/Api'
import AuthLayout from '../components/auth/AuthLayout'
import Field from '../components/auth/Field'
import SubmitButton from '../components/auth/SubmitButton'
import fieldErrors from '../utils/fieldErrors'

const Login = () => {
  const navigate = useNavigate()
  const { login, user } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
      const { data } = await API.post('/auth/login', { email, password })
      login(data.user, data.token)
      navigate('/chat')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account"
      error={error}
      footer={
        <>
          No account?{' '}
          <Link to="/signup" className="font-semibold text-accent-ink hover:underline">Sign up</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
          label="Password"
          icon="lock"
          type="password"
          reveal
          name="password"
          error={errors.password}
          placeholder="Enter password…"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <SubmitButton loading={loading} loadingText="Signing in…">Sign In</SubmitButton>
      </form>
    </AuthLayout>
  )
}

export default Login
