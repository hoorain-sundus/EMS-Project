import React, { useState } from 'react'

function Createtask() {

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

  const submiteHandler = (e)=>{
    e.preventDefault()

      setNewTask({taskTitle,taskDescription, taskDate, category, active:false, newTask:true, failed:false, completed:false})
      
    const data  =  JSON.parse(localStorage.getItem('employees'))
     
     data.forEach(function(elem){
           if(asignTo == elem.name){
             elem.tasks.push(newTask)

             console.log(elem)
           }
       })
     
     localStorage.setItem('employees', JSON.stringify(data));
     

    setAsignTo('')
    setCategory('')
    setTaskTitle('')
    setTaskDate('')
    setTaskDescription('')
  }

  return (
  <div className='bg-[#2d2d2d] p-5 mt-3 rounded-2xl'>
            <form onSubmit={(e)=>{
                 submiteHandler(e)
            }}
             className=' mt-1 flex w-full flex-wrap items-start justify-between'>
                <div className='w-1/2'>
                    <div>
                 <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                <input 
                  value={taskTitle}
                  onChange={(e)=>{
                     setTaskTitle(e.target.value)
                  }}
                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4' type='text' placeholder='Make UI Design'/>
               </div>
                    <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                <input 
                  value={taskDate}
                  onChange={(e)=>{
                     setTaskDate(e.target.value)
                  }}
                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4' type="date" />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Asign to</h3>
                <input 
                  value={asignTo}
                  onChange={(e)=>{
                     setAsignTo(e.target.value)
                  }}
                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4' type="text" placeholder='Employee name' />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                <input 
                   value={category}
                  onChange={(e)=>{
                     setCategory(e.target.value)
                  }}
                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4' type="text" placeholder='design, dev, etc' />
                </div>
                </div>
               <div className='w-1/2'>
                 <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                <textarea 
                  value={taskDescription}
                  onChange={(e)=>{
                     setTaskDescription(e.target.value)
                  }}
                className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-grey-400' name="" id="" cols="30" rows="10"></textarea>
                <button className='bg-emerald-400 cursor-pointer py-3 hover:bg-emerald-600 px-5 text-sm rounded w-full mt-4 '>Create Task</button>
               </div>
            </form>
        </div>
  )
}

export default Createtask