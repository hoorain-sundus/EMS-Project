import React from 'react'

const FailedTask = ({data}) => {
  return (
   <div className='flex-shrink-0 h-full p-5 w-[300px] bg-green-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='text-2xl mt-5 font-semibold'>{data.taskTitle}</h2>
          <p className='text-sm mt-2'>{data.taskDescription}</p>
          <div className='mt-2 '>
            <button className='w-full bg-red-500 p-2 rounded-xl cursor-pointer'>Failed</button>
         </div>
        </div>
  )
}

export default FailedTask