import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { getErrorMessage, getErrorStatus } from '../api/client'
import { Alert, Button, FormField, Input } from '../components'
import { useAuth } from '../hooks/useAuth'

export function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const next = searchParams.get('next') || '/'

  if (isAuthenticated) return <Navigate to={next} replace />

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await login(username.trim(), password)
      navigate(next, { replace: true })
    } catch (err) {
      setError(getErrorStatus(err) === 401 ? 'Невірний логін або пароль' : getErrorMessage(err, 'Не вдалося увійти'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="card login-card">
        <div className="login-card__brand">
          <h1 className="login-card__title">Вхід до системи</h1>
          <p className="text-muted">Облік автопарку підприємства</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {error && <Alert tone="danger">{error}</Alert>}
          <FormField label="Логін" required>
            <Input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              autoFocus
              required
            />
          </FormField>
          <FormField label="Пароль" required>
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </FormField>
          <Button type="submit" loading={submitting}>
            Увійти
          </Button>
        </form>

        <p className="login-card__hint">
          Демо-доступ: admin / admin123
          <br />
          або dispatcher / dispatcher123
        </p>
      </div>
    </div>
  )
}
