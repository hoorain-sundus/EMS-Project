import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full p-5 w-[300px] bg-red-400 rounded-xl'>
          <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='text-2xl mt-5 font-semibold'>{data.taskTitle}</h2>
          <p className='text-sm mt-2'>{data.taskDescription}</p>
           <div className='flex justify-between mt-4 '>
            <button className='bg-green-500 px-2 py-2 text-sm cursor-pointer rounded-xl hover:bg-green-400'>Mark as Completed</button>
            <button className='bg-red-600 px-2 py-2 text-sm cursor-pointer rounded-xl hover:bg-red-500' >Mark as Failed</button>
           </div>
        </div>
  )
}

export default AcceptTask