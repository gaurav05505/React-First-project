import React from 'react'
import Header from '../layers/Header'
import Ebody from '../layers/Ebody'


const Empl = ({data , changeUser}) => {

  return (
    
    <div className='h-screen w-screen p-15 '>
      <Header data={data} changeUser={changeUser} />
      <Ebody data={data} />
      
    </div>
  )
}

export default Empl
