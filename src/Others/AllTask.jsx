import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

function AllTask() {

  const authData = useContext(AuthContext)


  return (
    <div className='bg-[#2d2d2d] p-5 mt-2 rounded' >
        <div className='bg-blue-500 mb-2 py-2  px-4 flex justify-between'>
            <h2 className='w-1/5 font-medium text-lg'>Employee Name</h2>
            <h3 className='w-1/5 font-medium text-lg'>New Task</h3>
            <h5 className='w-1/5 font-medium text-lg'>Active Task</h5>
            <h5 className='w-1/5 font-medium text-lg'>Completed</h5>
            <h5 className='w-1/5 font-medium text-lg'>Failed</h5>
            </div>


        <div className=''>
            {authData.employees.map(function(elem, idx){
            return <div key={idx} className='border-2 border-white mb-2 py-2  px-4 flex justify-between'>
            <h2 className='w-1/5 font-medium text-lg'>{elem.name}</h2>
            <h3 className='w-1/5 font-medium text-lg'>{elem.taskCount.newTask}</h3>
            <h5 className='w-1/5 font-medium text-lg'>{elem.taskCount.active}</h5>
            <h5 className='w-1/5 font-medium text-lg'>{elem.taskCount.completed}</h5>
            <h5 className='w-1/5 font-medium text-lg'>{elem.taskCount.failed}</h5>
            </div>
        })}
        </div>
        
    </div>
  )
}

export default AllTask