import React, { createContext, useEffect, useState } from 'react'
import { GetLocalStroge, SetLocalStroge } from '../Stroge/LocalStroge';

export const AuthContext = createContext();


const Authprovider = ({children}) => {

    const [userData , setUserData ] = useState(null);

    useEffect(()=>{
      SetLocalStroge()
      const {employees } = GetLocalStroge()
      setUserData(employees )
    }, [])

  return (
    <div>
      <AuthContext.Provider value={[userData , setUserData]} >
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default Authprovider
