import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import {doctors as localDoctors} from '../../assets/assets.js'

const DoctorsList = () => {
  //const {changeAvailability}=useContext(AdminContext)
  const doctors = localDoctors
  return (
    <div  className='m-5 max-h-[90hv] overflow-y-scroll'>
        <h1 className='text-lg font-medium'>All Doctors</h1> 
        <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
          {
            doctors.map((item,index)=>(
              <div key={item.id} className='border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer group'>
                <img className='bg-indigo-50 group-hover:bg-primary transition-all duration-500' src={item.image} alt="" />
                <div className='p-4'>
                  <p className='text-neutral-800 text-lg font-medium'>{item.name}</p>
                  <p className='text-zinc-600 text-sm'>{item.speciality}</p>
                  <div className='mt-2 flex items-center gap-1 text-sm'>
                    <input type="checkbox" checked={item.available ?? false} readOnly/>
                    <p>Available</p>
                  </div>
                </div>
                </div>
            ))
          }
        </div>
    
    </div >
  )
}

export default DoctorsList