import { useState } from 'react'
import { Link } from 'react-router-dom'

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
const passwordMessage = 'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
const emailRegex = /^[A-Z0-9._%+-]+@(gmail\.com|hotmail\.com|outlook\.com|yahoo\.com)$/i
const emailMessage = 'Please use a valid Gmail, Hotmail, Outlook, or Yahoo email address'

const Signup = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        const normalizedEmail = email.trim().toLowerCase()

        if (!emailRegex.test(normalizedEmail)) {
            setError(emailMessage)
            setIsLoading(false)
            return
        }

        if (!passwordRegex.test(password)) {
            setError(passwordMessage)
            setIsLoading(false)
            return
        }

        try {
            const response = await fetch('/api/users/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email: normalizedEmail, password })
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
                <h3>Sign Up</h3>
                <p className="auth-subtitle">Create your Workout Buddy account</p>

                <label>Full Name:</label>
                <input
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                />

                <label>Email Address:</label>
                <input
                    type="email"
                    pattern="[A-Za-z0-9._%+-]+@(gmail\.com|hotmail\.com|outlook\.com|yahoo\.com)"
                    title={emailMessage}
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
                    {isLoading ? 'Creating account...' : 'Sign Up'}
                </button>

                {error && <div className="error">{error}</div>}

                <p className="auth-switch">
                    Already have an account? <Link to="/signin">Sign In</Link>
                </p>
            </form>
        </div>
    )
}

export default Signup
