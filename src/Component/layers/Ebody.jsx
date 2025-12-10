import React from 'react'
import Count from './Count'
import TaskList from '../TaskList/TaskList'

const Ebody = ({data}) => {
  return (
    <div>
      <div className='h-[530px] rounded-xl w-full bg-[#0D0D0D]  p-10 flex flex-col  overflow-y-auto '>
            <Count data={data} />
            <h2 className='text-[28px] font-bold text-white/52 mt-10 '>Tasks</h2>
            <TaskList data={data} />
      </div>
    </div>
  )
}

export default Ebody
