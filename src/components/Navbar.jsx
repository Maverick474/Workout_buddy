import { Link } from 'react-router-dom'

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem('user'))

    const handleLogout = () => {
        localStorage.removeItem('user')
        window.location.href = '/'
    }

    return (
        <header>
            <div className="container">
                <Link to="/">
                    <h1>Workout Buddy</h1>
                </Link>
                <nav className="nav-links">
                    {user ? (
                        <>
                            <span className="nav-email">{user.email}</span>
                            <button className="nav-logout" onClick={handleLogout}>Log Out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/signin">Sign In</Link>
                            <Link to="/signup" className="nav-signup">Sign Up</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Navbar