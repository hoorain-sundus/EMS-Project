import React from 'react'
import Header from '../../Others/Header'
import Createtask from '../../Others/Createtask'
import AllTask from '../../Others/AllTask'

function AdminDashboard(props) {

  return (
    <div className='w-full h-screen p-10 bg-[#1c1c1c]'>
        <Header changeUser={props.changeUser} />
        <Createtask />
        <AllTask />
    </div>
  )
}

export default AdminDashboard

//1:4:28