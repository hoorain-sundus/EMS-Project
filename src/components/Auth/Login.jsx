import React, { useState } from 'react'

function Login({handleLogin}) {


 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
  
  
      const submitHnadler = (e) => {
        e.preventDefault()
       handleLogin(email,password)
         setEmail('')
         setPassword('')
      }



  return (
    <div className='flex h-screen w-screen items-center justify-center bg-[#1c1c1c]'>
      <h6 className='text-6xl font-bold text-black text-center absolute left-[605px] top-[30px] '>LogIn</h6>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form
             onSubmit={(e) => {
                submitHnadler(e)
             }}
            className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e) => { 
                    setEmail(e.target.value)
                }}
                required
                 className='border-2 rounded-full outline-none bg-transparent border-emerald-600 text-xl text-black py-3 px-5 placeholder:text-grey-400' type='email' placeholder='Enter your email'
                 />
                <input
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value)
                }}
                 required
                  className='border-2 rounded-full outline-none bg-transparent border-emerald-600 text-xl text-black py-3 mt-3 px-5 placeholder:text-grey-400' type='password' placeholder='Enter password'
                  />
                <button className='border-none mt-5 rounded-full outline-none bg-emerald-600 text-xl text-white py-3 px-5 cursor-pointer hover:bg-emerald-400'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login