import React, { useState } from 'react'

const Header = (props) => {

  const [userName , setUserName] = useState("")

  // if(!data) {
  //   setUserName("Admin")
  // }else{
  //   setUserName(data.firstName)
  // }

  const LogoutUser = ()=> {
    localStorage.setItem('loggedInUser', "")
    props.changeUser("")
  }

  return (
    <div className='mb-10'>
      <div className='flex items-center justify-between'>
        <div>
            <div className='h-10 w-10 rounded-[50%] mb-2 bg-white'></div>
            <div>
                <h1 className='text-3xl font-bold mb-2'>hello User</h1>
                <p className='text-[16px] font-medium text-white/52'>Welocome to your DashBoard</p>
            </div>
        </div>

        <button className="h-[47px] w-40 rounded-xl border border-[#353535] 
                   bg-transparent text-white 
                   hover:bg-red-400 hover:scale-105 
                   transition transform duration-300 ease-in-out"
                   onClick={LogoutUser}
                   >

                    Logout
        </button>
      </div>
    </div>
  )
}

export default Header
