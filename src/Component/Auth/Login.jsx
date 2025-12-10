import React, { useState } from 'react'

const Login = ({handeler}) => {
    

    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")

    const submitHandler = (e)=>{
        e.preventDefault()
        handeler(email , password)
        setEmail("")
        setPassword("")
        
    }



  return (
    <div className='h-100% w-100% flex justify-center items-center flex-col'>
      <div>
        {/* heading  */}
        <div className='flex flex-col justify-center items-center mt-15 mb-10' >
            <h1 className='text-[64px] font-bold bg-linear-to-b from-white to-black  bg-clip-text text-transparent '>Login</h1>
            <p className='text-[16px] text-white/52 '>Please Login to Your Account </p>
        </div>

        {/* form  */}
        <div>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}>
                <div className='flex flex-col gap-2.5 '>
                    <label htmlFor="">Email</label>
                    <input

                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                        
                    }}

                    required className='bg-[#121212]  h-[51px] w-full sm:w-[400px] md:w-[450px] lg:w-[502px] px-4 rounded-md mb-5  '
                    type="email" placeholder='Enter your email'  />
                </div>

                <div className='flex flex-col gap-2.5 '>
                    <label htmlFor="">Password</label>
                    <input
                    value={password} 
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    required className='bg-[#121212]   h-[51px] w-full sm:w-[400px] md:w-[450px] lg:w-[502px] px-4 rounded-md '
                    type="password" placeholder='Enter your Password'  />
                </div>

                <p className='text-[16px] text-[#FFB6A2] mt-2.5 mb-6'>Forget Password?</p>      
                <button className='bg-[#8DFFA6] text-black font-medium  h-[51px] w-full sm:w-[400px] md:w-[450px] lg:w-[502px] px-4 rounded-md'>Login</button>  

                <div className='flex gap-5 mt-10 '>
                    <button className='h-[51px] w-60 flex justify-center items-center gap-2.5 rounded border border-[#121212]'> <img className='h-6' src="/google.png" alt="" /> Google </button>
                    <button className='h-[51px] w-60 flex justify-center items-center gap-2.5 rounded border border-[#121212]'> <img src="/facebook.png" alt="" /> FaceBook </button>
                </div>

            </form>
        </div>

      </div>
    </div>
  )
}

export default Login
