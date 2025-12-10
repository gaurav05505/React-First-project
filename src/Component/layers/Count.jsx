import React from 'react'
import Card from './Card'

const Count = ({data}) => {
  return (
    <div className='w-full flex flex-wrap gap-6 justify-center md:gap-10'>
      <Card
      bgColor="#76957A"
      title="New Task"
      subtitle="New Task Count" 
      num = {data.taskCounts.newTask}
      />

      <Card
      bgColor="#797A7D"
      title="Completed"
      subtitle="Completed Task Count" 
      num = {data.taskCounts.completed}
      />

      <Card
      bgColor="#BB7459"
      title="Accepted"
      subtitle="Tasks you have accepted" 
      num = {data.taskCounts.active}
      />

      <Card
      bgColor="#B83F3F"
      title="Failed"
      subtitle="You Have failed to complete" 
      num = {data.taskCounts.failed}
      />
    </div>
  )
}

export default Count
