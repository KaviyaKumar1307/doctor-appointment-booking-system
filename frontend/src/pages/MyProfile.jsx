import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { assets } from '../assets/assets'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
const MyProfile = () => {
  const { setUserData: setGlobalUserData } = useContext(AppContext)
  const [userData, setUserData] = useState(null)
  const [isEdit, setIsEdit] = useState(false)

  // 🔹 Fetch profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token")

        const res = await axios.get(
          "http://localhost:4000/api/user/get-profile",
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (res.data.success) {
          setUserData(res.data.userData)
        }

      } catch (error) {
        console.log(error)
      }
    }

    fetchProfile()
  }, [])

  // 🔹 Update profile
  const updateProfile = async () => {
    try {
      const token = localStorage.getItem("token")

      const res = await axios.post(
        "http://localhost:4000/api/user/update-profile",
        {
          ...userData,
          address: JSON.stringify(userData.address)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (res.data.success) {
        alert("Profile Updated")
       const profileRes = await axios.get(
        "http://localhost:4000/api/user/get-profile",
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (profileRes.data.success) {
        setUserData(profileRes.data.userData)
        setGlobalUserData(profileRes.data.userData)
      }

      }

    } catch (error) {
      console.log(error)
    }
  }

  // 🔹 Loading state
  if (!userData) return <p className='p-5'>Loading...</p>

  return (
    <div className='max-w-lg flex flex-col gap-2 text-sm'>

      {/* Profile Image */}
      <img
        className='w-36 rounded'
        src={userData.gender === "Male" ? assets.male : userData.gender==="Female"?assets.female:""}
        alt=""
      />

      {/* Name */}
      {
        isEdit
          ? <input
              className='bg-gray-50 text-3xl font-medium max-w-60 mt-4'
              type="text"
              value={userData.name}
              onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
            />
          : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
      }

      <hr className='bg-zinc-400 h-[1px] border-none' />

      {/* Contact Info */}
      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>

          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email}</p>

          <p className='font-medium'>Phone:</p>
          {
            isEdit
              ? <input
                  className='bg-gray-100 max-w-52'
                  type="text"
                  value={userData.phone}
                  onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                />
              : <p className='text-blue-400'>{userData.phone}</p>
          }

          <p className='font-medium'>Address:</p>
          {
            isEdit
              ? <p>
                  <input
                    className='bg-gray-50'
                    value={userData.address?.line1}
                    onChange={(e) =>
                      setUserData(prev => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value }
                      }))
                    }
                  />
                  <br />
                  <input
                    className='bg-gray-50'
                    value={userData.address?.line2}
                    onChange={(e) =>
                      setUserData(prev => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value }
                      }))
                    }
                  />
                </p>
              : <p className='text-gray-500'>
                  {userData.address?.line1}
                  <br />
                  {userData.address?.line2}
                </p>
          }

        </div>
      </div>

      {/* Basic Info */}
      <div>
        <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>

          <p className='font-medium'>Gender:</p>
          {
            isEdit
              ? <select
                  className='max-w-20 bg-gray-100'
                  value={userData.gender}
                  onChange={(e) =>
                    setUserData(prev => ({ ...prev, gender: e.target.value }))
                  }
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              : <p className='text-gray-400'>{userData.gender}</p>
          }

          <p className='font-medium'>Birthday:</p>
          {
            isEdit
              ? <input
                  className='max-w-28 bg-gray-100'
                  type="date"
                  value={userData.dob}
                  onChange={(e) =>
                    setUserData(prev => ({ ...prev, dob: e.target.value }))
                  }
                />
              : <p className='text-gray-400'>{userData.dob}</p>
          }

        </div>
      </div>

      {/* Button */}
      <div className='mt-10'>
        <button
          className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
          onClick={() => {
            if (isEdit) updateProfile()
            setIsEdit(!isEdit)
          }}
        >
          {isEdit ? "Save Information" : "Edit"}
        </button>
      </div>

    </div>
  )
}

export default MyProfile