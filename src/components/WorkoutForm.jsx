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

    const handleSubmit = async (e) => {
        e.preventDefault()
        const trimmedTitle = title.trim()

        if (!titleRegex.test(trimmedTitle)) {
            setError(titleMessage)
            return
        }

        const workout = { title: trimmedTitle, load, reps }

        const response = await fetch('/api/workouts/', {
            method: "POST",
            body: JSON.stringify(workout),
            headers: getAuthHeaders()
        })
        const json = await response.json()

        if (!response.ok) {
            setError(json.error)
        }

        if (response.ok) {
            setTitle('')
            setLoad('')
            setReps('')
            setError(null)
            dispatch({ type: 'CREATE_WORKOUT', payload: json })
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
            />

            <label>Load (kg):</label>
            <input
                type="number"
                maxLength={50}
                onChange={(e) => setLoad(e.target.value)}
                value={load}
            />

            <label>Reps:</label>
            <input
                type="number"
                maxLength={50}
                onChange={(e) => setReps(e.target.value)}
                value={reps}
            />

            <button>Add Workout</button>
            {error && <div className="error">{error}</div>}
        </form>
    )
}

export default WorkoutForm
