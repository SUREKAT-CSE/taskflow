import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ALLOWED_EMAIL = 'user@gmail.com'
const ALLOWED_PASSWORD = '12345'

function Login({ isAuthenticated, onLoginSuccess }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const validationErrors = useMemo(() => {
    const nextErrors = {}

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.password) {
      nextErrors.password = 'Password is required.'
    } else if (form.password.length < 5) {
      nextErrors.password = 'Password must be at least 5 characters.'
    }

    return nextErrors
  }, [form.email, form.password])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setAuthError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)

    if (Object.keys(validationErrors).length > 0) return

    if (form.email.trim().toLowerCase() !== ALLOWED_EMAIL || form.password !== ALLOWED_PASSWORD) {
      setAuthError('Invalid credentials. Use the provided demo account details.')
      return
    }

    onLoginSuccess()
    console.log({ email: form.email.trim().toLowerCase() })
    navigate('/')
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-zinc-100 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 text-center">
          <div className="text-3xl font-semibold tracking-tight text-violet-600 dark:text-violet-500">
            Taskflow
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Log in
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            welcome back
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {submitted && validationErrors.email ? (
              <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {submitted && validationErrors.password ? (
              <p className="mt-1 text-sm text-red-600">
                {validationErrors.password}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 disabled:opacity-60"
          >
            Log in
          </button>
          {authError ? (
            <p className="text-center text-sm text-red-600">{authError}</p>
          ) : null}

          <p className="pt-1 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-500 dark:hover:text-violet-400"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login

