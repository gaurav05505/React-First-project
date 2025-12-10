import React, { useContext, useState } from 'react'
import Login from './Component/Auth/Login'
import Empl from './Component/Dashboard/Empl'
import Admin from './Component/Dashboard/Admin'
import { useEffect } from 'react'
import { GetLocalStroge, SetLocalStroge } from './Stroge/LocalStroge'
import { AuthContext } from './Context/Authprovider'


const App = () => {

  const [userData , setUserData] = useContext(AuthContext)

  const [user , setUser ] = useState(null);
  const [loggedInUserData , setLoggedInUserData] = useState(null);

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')

    if(loggedInUser){
      const userData =JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  },[])
  

  const handeler = (email , password)=> {
    if(email == 'admin@me.com' && password == '123' ){
      setUser("admin")
      localStorage.setItem("loggedInUser" , JSON.stringify({role : 'admin'}))
      
    }else if(userData){
      const employee = userData.find((e)=> email == e.email && password == e.password)
      if (employee){
        setUser("emplo")
        setLoggedInUserData(employee)
        localStorage.setItem("loggedInUser" , JSON.stringify({role : 'emplo' , data : employee}))
      }
      
      
    }
    else{
      alert("invalade user")
    }
  }

  


  return (
    <div className='bg-black h-screen w-screen text-white'>
      {!user && <Login handeler ={handeler} />}
      {user === "admin" && <Admin changeUser={setUser} />}
      {user === "emplo" && <Empl changeUser={setUser} data={loggedInUserData} />}
      
    </div>
  )
}

export default App
