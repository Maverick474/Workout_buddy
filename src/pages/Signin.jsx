import { useState } from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch('/api/users/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })

            const json = await response.json()

            if (!response.ok) {
                setError(json.message)
                return
            }

            // Store user info/token in localStorage
            localStorage.setItem('user', JSON.stringify(json))
            // Redirect to home
            window.location.href = '/'
        }
        catch (error) {
            setError('Could not connect to the server. Please try again.')
        }
        finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h3>Sign In</h3>
                <p className="auth-subtitle">Welcome back to Workout Buddy</p>

                <label>Email Address:</label>
                <input
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                />

                <label>Password:</label>
                <input
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                />

                <button disabled={isLoading}>
                    {isLoading ? 'Signing in...' : 'Sign In'}
                </button>

                {error && <div className="error">{error}</div>}

                <p className="auth-switch">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </form>
        </div>
    )
}

export default Signin
