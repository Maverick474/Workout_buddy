/**
 * Returns Authorization headers with the JWT token from localStorage.
 * Use this in every fetch call to protected API routes.
 */
export const getAuthHeaders = () => {
    const user = JSON.parse(localStorage.getItem('user'))
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user?.token}`
    }
}
