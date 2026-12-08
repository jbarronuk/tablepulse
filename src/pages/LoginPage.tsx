import { useState, type FormEvent } from 'react'
import { useSession } from '../hooks/useSession'
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import ErrorMessage from '../components/ErrorMessage'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? "/"
  const { session, loading, signIn } = useSession()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent) {
      e.preventDefault()
      setError("")
      setSubmitting(false)

      setSubmitting(true)
      const signInError = await signIn(email, password)
      setSubmitting(false)

      if (signInError) {
        setError(signInError.message)
      } else {
        navigate(from, { replace: true })
      }
  }

  if (loading) return null
  if (session) return <Navigate to={from} replace />
  return (
    <> 
      <section>
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' autoComplete="current-password" required={ true } />
          </label>
          
          <button type="submit" disabled={submitting}>{submitting ? "Signing in..." : "Sign In"}</button>
          { error && <ErrorMessage message={error} /> }
        </form>
      </section>
    </>
  )
}

export default LoginPage
