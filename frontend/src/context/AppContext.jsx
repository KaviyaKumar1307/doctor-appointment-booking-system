import { createContext, useEffect, useState } from "react"
import axios from 'axios'
import { toast } from "react-toastify"
import { doctors as localDoctors } from "../assets/assets"   // 👈 ADD THIS

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const backendUrl = "http://localhost:4000"

    const [token, setToken] = useState(localStorage.getItem('token') || '')
    const [userData, setUserData] = useState(null)

    const [doctors, setDoctors] = useState([])   // 👈 ADD THIS

    // 🔹 Load doctors
    const getDoctorsData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/list')

            if (data.success && data.doctors.length > 0) {
                setDoctors(data.doctors)
            } else {
                // 👉 fallback to local data
                setDoctors(localDoctors)
            }

        } catch (error) {
            console.log("Using local doctors data")
            setDoctors(localDoctors)   // 👈 IMPORTANT
        }
    }

    // 🔹 Load user profile
    const loadUserProfileData = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/user/get-profile',
                { headers: { Authorization: `Bearer ${token}` } }
            )

            if (data.success) {
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
        }
    }

    const value = {
        backendUrl,
        token, setToken,
        userData, setUserData,
        doctors,getDoctorsData   // 👈 ADD THIS
    }

    useEffect(() => {
        getDoctorsData()   // 👈 CALL THIS
    }, [])

    useEffect(() => {
        if (token) loadUserProfileData()
        else setUserData(false)
    }, [token])

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider