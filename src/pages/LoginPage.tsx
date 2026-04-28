import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

type Mode = 'login' | 'register'

interface FormState {
  name: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

// ── Password strength indicator ──────────────────────────────────────────────
const PasswordStrength: React.FC<{ password: string }> = ({ password }) => {
  if (!password) return null
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]
  const score = checks.filter(Boolean).length
  const label = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][score]
  const color = ['bg-red-400', 'bg-red-400', 'bg-yellow-400', 'bg-green-400', 'bg-green-600'][score]
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn('h-[3px] flex-1 rounded-full transition-all duration-300', i < score ? color : 'bg-border')} />
        ))}
      </div>
      <p className="text-[11px] text-muted">{label}</p>
    </div>
  )
}

// ── Validation helpers ───────────────────────────────────────────────────────
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

const validateRegister = (form: FormState): FormErrors => {
  const e: FormErrors = {}
  if (!form.name.trim())           e.name = 'Name is required.'
  if (!form.email.trim())          e.email = 'Email is required.'
  else if (!isValidEmail(form.email)) e.email = 'Please enter a valid email address.'
  if (!form.password)              e.password = 'Password is required.'
  else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
  if (!form.confirmPassword)       e.confirmPassword = 'Please confirm your password.'
  else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.'
  return e
}

const validateLogin = (form: FormState): FormErrors => {
  const e: FormErrors = {}
  if (!form.email.trim())          e.email = 'Email is required.'
  else if (!isValidEmail(form.email)) e.email = 'Please enter a valid email address.'
  if (!form.password)              e.password = 'Password is required.'
  return e
}

// ── Input field with per-field error ─────────────────────────────────────────
const InputField: React.FC<{
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  error?: string
}> = ({ label, type = 'text', value, onChange, placeholder, error }) => (
  <div>
    <label className="block text-[10px] tracking-[0.15em] uppercase text-muted mb-2">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(
        'w-full px-4 py-3 border bg-transparent text-[14px] text-ink transition-colors outline-none',
        error ? 'border-red-400 focus:border-red-500' : 'border-border focus:border-ink'
      )}
    />
    {error && <p className="text-[11px] text-red-500 mt-1.5">{error}</p>}
  </div>
)

// ── Page component ────────────────────────────────────────────────────────────
export const LoginPage: React.FC = () => {
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode]       = useState<Mode>('login')
  const [form, setForm]       = useState<FormState>({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors]   = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const update = (key: keyof FormState) => (v: string) => {
    setForm((p) => ({ ...p, [key]: v }))
    // Clear field error + general error as user types
    if (errors[key] || errors.general) setErrors((p) => ({ ...p, [key]: undefined, general: undefined }))
  }

  const switchMode = (next: Mode) => {
    setMode(next)
    setErrors({})
    setForm({ name: '', email: '', password: '', confirmPassword: '' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Client-side field validation first
    const fieldErrors = mode === 'register' ? validateRegister(form) : validateLogin(form)
    if (Object.keys(fieldErrors).length > 0) { setErrors(fieldErrors); return }

    setLoading(true)
    await new Promise((r) => setTimeout(r, 400))

    if (mode === 'login') {
      const err = login(form.email, form.password)
      if (err) { setErrors({ general: err }); setLoading(false); return }
    } else {
      const err = register(form.name, form.email, form.password)
      if (err) { setErrors({ general: err }); setLoading(false); return }
    }

    setLoading(false)
    navigate('/')
  }

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center">
      <div className="animate-fade-up w-full max-w-[420px] px-5 md:px-8 py-4">

        {/* Heading */}
        <div className="text-center mb-8 md:mb-10">
          <h1 className="font-serif font-light text-[34px] md:text-[42px] mb-2">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>
          <p className="text-[13px] text-muted">
            {mode === 'login' ? 'Welcome back to Fashion' : 'Join the Fashion community'}
          </p>
        </div>

        {/* General error banner (wrong password, duplicate email, etc.) */}
        {errors.general && (
          <div className="mb-5 px-4 py-3 border border-red-200 bg-red-50">
            <p className="text-[12px] text-red-600">{errors.general}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 mb-6">

          {mode === 'register' && (
            <InputField
              label="Full Name"
              value={form.name}
              onChange={update('name')}
              placeholder="Your full name"
              error={errors.name}
            />
          )}

          <InputField
            label="Email Address"
            type="email"
            value={form.email}
            onChange={update('email')}
            placeholder="you@example.com"
            error={errors.email}
          />

          <div>
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={update('password')}
              placeholder={mode === 'register' ? 'Min. 8 characters' : '••••••••'}
              error={errors.password}
            />
            {/* Strength meter only shown while registering */}
            {mode === 'register' && <PasswordStrength password={form.password} />}
          </div>

          {mode === 'register' && (
            <InputField
              label="Confirm Password"
              type="password"
              value={form.confirmPassword}
              onChange={update('confirmPassword')}
              placeholder="Re-enter your password"
              error={errors.confirmPassword}
            />
          )}

          <div className="pt-2">
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </Button>
          </div>
        </form>

        {/* Mode toggle */}
        <p className="text-center text-[13px] text-muted">
          {mode === 'login' ? 'New to Fashion? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
            className="bg-transparent border-none cursor-pointer text-[13px] text-ink underline hover:text-muted transition-colors font-sans"
          >
            {mode === 'login' ? 'Create account' : 'Sign in'}
          </button>
        </p>

        {/* Guest option */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="bg-transparent border-none cursor-pointer text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors font-sans"
          >
            Continue as Guest →
          </button>
        </div>
      </div>
    </div>
  )
}