import React, { useState } from 'react'

const Header = (props) => {
     
  // const [userName, setUserName] = useState('')
  //  if(!data){
  //    setUserName('Admin')
  //  }else{
  //    setUserName(data.name)
  //  }

  const logOutUser = ()=>{
     localStorage.setItem('loggedInUser', '')
    //  window.location.reload();
      props.changeUser('')
  }

  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>userName 👋</span> </h1>
        <button onClick={logOutUser} className='bg-red-500 text-white px-5 py-2 text-lg font-medium rounded-full cursor-pointer hover:bg-red-400'>Log Out</button>
    </div>
  )
}

export default Header