import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyAppointments = () => {

  const [appointments, setAppointments] = useState([])

  // ================= FETCH APPOINTMENTS =================
  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token")

      const { data } = await axios.get(
        "http://localhost:4000/api/user/appointments",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (data.success) {
        setAppointments(data.appointments)
      }

    } catch (error) {
      console.log(error)
    }
  }

  // ================= CANCEL APPOINTMENT =================
  const cancelAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token")

      const { data } = await axios.post(
        "http://localhost:4000/api/user/cancel-appointment",
        { appointmentId: id },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (data.success) {
        toast.success("Appointment Cancelled")
        fetchAppointments()
      }

    } catch (error) {
      console.log(error)
    }
  }

  // ================= FAKE PAYMENT =================
  const makePayment = async (id) => {
    try {
      const token = localStorage.getItem("token")

      const { data } = await axios.post(
        "http://localhost:4000/api/user/pay",
        { appointmentId: id },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (data.success) {
        toast.success("Payment Successful 🎉")
        fetchAppointments()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
    }
  }

  // ================= MANUAL REMOVE (UI ONLY) =================
  const removeFromView = (id) => {
    setAppointments(prev =>
      prev.filter(item => item._id !== id)
    )
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>
        My Appointments
      </p>

      <div>
        {appointments.map((item, index) => (
          <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b'>

            {/* IMAGE */}
            <img className='w-32 bg-indigo-50' src={item.docData.image} alt="" />

            {/* DETAILS */}
            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold'>
                {item.docData.name}
              </p>

              <p>{item.docData.speciality}</p>

              <p className='text-xs mt-1'>
                <span className='font-medium'>Date:</span> {item.slotDate}
              </p>

              <p className='text-xs'>
                <span className='font-medium'>Time:</span> {item.slotTime}
              </p>

              <p className='text-xs mt-1 font-semibold text-green-600'>
                Fee: ₹{item.amount}
              </p>
            </div>

            {/* ACTIONS */}
            <div className='flex flex-col gap-2 justify-end'>

              {/* PAY BUTTON */}
              {!item.payment && !item.cancelled && (
                <button
                  onClick={() => makePayment(item._id)}
                  className='py-2 border hover:bg-green-600 hover:text-white'
                >
                  Pay ₹{item.amount}
                </button>
              )}

              {/* CANCEL BUTTON */}
              {!item.payment && !item.cancelled && (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  className='py-2 border hover:bg-red-600 hover:text-white'
                >
                  Cancel Appointment
                </button>
              )}

              {/* PAYMENT STATUS */}
              {item.payment && (
                <p className='text-green-600 font-medium'>Paid</p>
              )}

              {/* CANCEL STATUS */}
              {item.cancelled && (
                <div className='flex items-center gap-2'>
                  <p className='text-red-500'>Cancelled</p>

                  {/* OPTIONAL REMOVE BUTTON */}
                  <button
                    onClick={() => removeFromView(item._id)}
                    className='text-red-600 font-bold text-xl'
                    title="Remove from view"
                  >
                    ✕
                  </button>
                </div>
              )}

            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments