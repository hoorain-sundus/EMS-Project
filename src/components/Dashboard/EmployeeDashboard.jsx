import React from 'react'
import Header from '../../Others/Header'
import TaskList from '../../Others/TaskList'
import TaskL from '../TaskList/TaskL'

function EmployeeDashboard(props) {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
      <Header changeUser={props.changeUser} data={props.data}/>
      <TaskList  data={props.data}/>
      <TaskL  data={props.data}/>
    </div>
  )
}

export default EmployeeDashboard
