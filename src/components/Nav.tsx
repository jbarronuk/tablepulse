import { Link, useNavigate } from "react-router-dom"
import { useSession } from "../hooks/useSession"
import { tables } from "../config/tables"
import { useState } from "react"

function Nav() {

    const { session, loading, signOut } = useSession()
    const navigate = useNavigate()
    const [error, setError] = useState("")

    const handleLogout = async () => {
        setError("")
        const signOutError = await signOut()
        if (signOutError) setError(signOutError.message)
        else navigate('/login', { replace: true })
    }
    return (
        <nav>
          <Link to="/">Home</Link>
          {session && tables.map(t => (
            <span key={t.path}> | <Link to={t.path}>{t.label}</Link></span>
          ))}
          {!loading && (
            session
              ? <span> | <button className="link-button" onClick={handleLogout}>Logout</button></span>
              : <span> | <Link to="/login">Login</Link></span>
          )}
          { error && <span> | { error }</span>}
        </nav>
    )
}
export default Nav