import { useState } from 'react'
import { useWorkoutContext } from '../hooks/useWorkoutContext'
import { getAuthHeaders } from '../utils/authHeaders'

const titleRegex = /^[A-Za-z][A-Za-z0-9 ]*$/
const titleMessage = 'Exercise title must start with a letter and can only contain letters, numbers, and spaces'

const WorkoutForm = () => {
    const { dispatch } = useWorkoutContext()
    const [title, setTitle] = useState('')
    const [load, setLoad] = useState('')
    const [reps, setReps] = useState('')
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        const trimmedTitle = title.trim()
        const loadValue = Number(load)
        const repsValue = Number(reps)

        if (!titleRegex.test(trimmedTitle)) {
            setError(titleMessage)
            return
        }

        if (trimmedTitle.length < 5) {
            setError('Exercise title must be at least 5 characters')
            return
        }

        if (!load || loadValue < 1 || loadValue > 100) {
            setError('Load must be between 1 and 100')
            return
        }

        if (!reps || repsValue < 1 || repsValue > 100) {
            setError('Reps must be between 1 and 100')
            return
        }

        const workout = { title: trimmedTitle, load: loadValue, reps: repsValue }
        setIsLoading(true)

        try {
            const response = await fetch('/api/workouts', {
                method: 'POST',
                body: JSON.stringify(workout),
                headers: getAuthHeaders()
            })
            const json = await response.json()

            if (!response.ok) {
                setError(json.error || json.message || 'Could not create workout')
                return
            }

            setTitle('')
            setLoad('')
            setReps('')
            dispatch({ type: 'CREATE_WORKOUT', payload: json })
        }
        catch (error) {
            setError('Could not connect to the server. Please try again.')
        }
        finally {
            setIsLoading(false)
        }
    }

    return (
        <form className="create" onSubmit={handleSubmit}>
            <h3>Add a New Workout</h3>

            <label>Exercise Title:</label>
            <input
                type="text"
                maxLength={50}
                pattern="[A-Za-z][A-Za-z0-9 ]*"
                title={titleMessage}
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                required
            />

            <label>Load (kg):</label>
            <input
                type="number"
                min="1"
                max="100"
                onChange={(e) => setLoad(e.target.value)}
                value={load}
                required
            />

            <label>Reps:</label>
            <input
                type="number"
                min="1"
                max="100"
                onChange={(e) => setReps(e.target.value)}
                value={reps}
                required
            />

            <button disabled={isLoading}>{isLoading ? 'Adding...' : 'Add Workout'}</button>
            {error && <div className="error">{error}</div>}
        </form>
    )
}

export default WorkoutForm
