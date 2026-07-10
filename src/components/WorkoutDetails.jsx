import { useState } from 'react'
import { useWorkoutContext } from '../hooks/useWorkoutContext'
import { getAuthHeaders } from '../utils/authHeaders'

const WorkoutDetails = ({ workout }) => {
    const { dispatch } = useWorkoutContext()

    // UPDATE: local state to toggle edit mode and track form field values
    const [isEditing, setIsEditing] = useState(false)
    const [title, setTitle] = useState(workout.title)
    const [load, setLoad] = useState(workout.load)
    const [reps, setReps] = useState(workout.reps)

    // DELETE: sends DELETE request to backend and removes workout from context
    const handleDelete = async () => {
        const response = await fetch('/api/workouts/' + workout._id, {
            method: 'DELETE',
            headers: getAuthHeaders()
        })
        const json = await response.json()

        if (response.ok) {
            dispatch({ type: 'DELETE_WORKOUT', payload: json })
        }
    }

    // UPDATE: sends PATCH request to backend with updated fields and updates context
    const handleUpdate = async (e) => {
        e.preventDefault()

        const updatedWorkout = { title, load, reps }

        const response = await fetch('/api/workouts/' + workout._id, {
            method: 'PATCH',
            body: JSON.stringify(updatedWorkout),
            headers: getAuthHeaders()
        })
        const json = await response.json()

        if (response.ok) {
            dispatch({ type: 'UPDATE_WORKOUT', payload: json })
            setIsEditing(false)
        }
    }

    // UPDATE: renders inline edit form when edit icon is clicked
    if (isEditing) {
        return (
            <div className="workout-details">
                <form className="edit-form" onSubmit={handleUpdate}>
                    <label>Exercise Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <label>Load (kg):</label>
                    <input
                        type="number"
                        value={load}
                        onChange={(e) => setLoad(e.target.value)}
                    />

                    <label>Reps:</label>
                    <input
                        type="number"
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                    />

                    <div className="edit-actions">
                        <button type="submit" className="btn-save">Save</button>
                        <button type="button" className="btn-cancel" onClick={() => {
                            setTitle(workout.title)
                            setLoad(workout.load)
                            setReps(workout.reps)
                            setIsEditing(false)
                        }}>Cancel</button>
                    </div>
                </form>
            </div>
        )
    }

    return (
        <div className="workout-details">
            <h4>{workout.title}</h4>
            <p><strong>Load (kg): </strong>{workout.load}</p>
            <p><strong>Reps: </strong>{workout.reps}</p>
            {/* UPDATE & DELETE: action icons for each workout card */}
            <div className="workout-actions">
                <span className="material-symbols-outlined" onClick={() => setIsEditing(true)}>edit</span>
                <span className="material-symbols-outlined" onClick={handleDelete}>delete</span>
            </div>
        </div>
    )
}

export default WorkoutDetails