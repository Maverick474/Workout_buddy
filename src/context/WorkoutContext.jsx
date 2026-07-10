import { createContext, useReducer } from 'react'

export const WorkoutContext = createContext()

export const workoutsReducer = (state, action) => {
    switch (action.type) {
        case "SET_WORKOUTS":
            return { workouts: action.payload }
        case "CREATE_WORKOUT":
            return { workouts: [action.payload, ...(state.workouts || [])] }
        // DELETE: filters out the deleted workout by its _id
        case "DELETE_WORKOUT":
            return { workouts: state.workouts.filter(w => w._id !== action.payload._id) }
        // UPDATE: replaces the matching workout with the updated one from backend
        case "UPDATE_WORKOUT":
            return {
                workouts: state.workouts.map(w =>
                    w._id === action.payload._id ? action.payload : w
                )
            }
        default:
            return state
    }
}

export const WorkoutContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(workoutsReducer, {
        workouts: null
    })



    return (
        <WorkoutContext.Provider value={{ ...state, dispatch }}>
            {children}
        </WorkoutContext.Provider>
    )
}