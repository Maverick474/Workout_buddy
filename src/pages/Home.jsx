import { useEffect } from 'react'
import { useWorkoutContext } from '../hooks/useWorkoutContext'
import { getAuthHeaders } from '../utils/authHeaders'

import WorkoutDetails from '../components/WorkoutDetails'
import WorkoutForm from '../components/WorkoutForm'

const Home = () => {
    const { workouts, dispatch } = useWorkoutContext()

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch('/api/workouts', {
                headers: getAuthHeaders()
            })
            const data = await response.json()

            if (response.ok) {
                dispatch({ type: "SET_WORKOUTS", payload: data })
            }
        }

        fetchData()
    }, [dispatch])

    return (
        <div className="home">
            <div className="workouts">
                {workouts && workouts.map((workout) => (
                    <WorkoutDetails key={workout._id} workout={workout} />
                ))}
            </div>
            <WorkoutForm />
        </div>
    )
}

export default Home