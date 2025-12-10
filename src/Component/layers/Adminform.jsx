import React, { useContext, useState } from 'react'
import { AuthContext } from '../../Context/Authprovider'

const Adminform = () => {

  const [userData , setUserData] = useContext(AuthContext)

  const [taskTitle , setTaskTitle] = useState("")
  const [taskDecp , setTaskDecp] = useState("")
  const [taskDate , setTaskDate] = useState("")
  const [taskCat , setTaskCat] = useState("")
  const [taskAsign , setTaskAsign] = useState("")

  const [newTask , setNewTask] = useState({})

  const submitHandler = (e)=>{
    e.preventDefault()
    
    const newTaskObj = {
      taskTitle,
      taskDecp,
      taskDate,
      taskCat,
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }

    
    

    const updatedData = userData.map((user)=>{
      if(taskAsign == user.firstName){
        return {
          ...user,
          tasks: [...user.tasks, newTaskObj],
          taskCounts: {
            ...user.taskCounts,
            newTask: user.taskCounts.newTask + 1,
          }
        }  
      }
      return user
    })

    setUserData(updatedData)
    localStorage.setItem('employees', JSON.stringify(updatedData));
    console.log(updatedData);

    setTaskTitle("")
    setTaskDate("")
    setTaskAsign("")
    setTaskDecp("")
    setTaskCat("")
    
  }


  return (
    <div className="w-full">
      <form 
        onSubmit={submitHandler} 
        className="flex flex-col lg:flex-row justify-between gap-10"
      >

        {/* LEFT SIDE */}
        <div className="w-full lg:w-auto">
          
          <div className='flex flex-col gap-1.5 mb-5'>
            <label className='pl-1.5 text-[14px] font-medium'>Task Title</label>
            <input 
              type="text" 
              placeholder='Enter Task Title'
              required 
              className='bg-[#121212] h-[51px] w-full lg:w-[400px] px-4 rounded-md'
              value={taskTitle}
              onChange={(e)=> setTaskTitle(e.target.value)}
            />
          </div>

          <div className='flex flex-col gap-1.5 mb-5'>
            <label className='pl-1.5 text-[14px] font-medium'>Date</label>
            <input 
              type="date"
              required 
              className='bg-[#121212] h-[51px] w-full lg:w-[400px] px-4 rounded-md'
              value={taskDate}
              onChange={(e)=> setTaskDate(e.target.value)}
            />
          </div>

          <div className='flex flex-col gap-1.5 mb-5'>
            <label className='pl-1.5 text-[14px] font-medium'>Assign To</label>
            <input 
              type="text" 
              placeholder='Employee Name'
              required 
              className='bg-[#121212] h-[51px] w-full lg:w-[400px] px-4 rounded-md'
              value={taskAsign}
              onChange={(e)=> setTaskAsign(e.target.value)}
            />
          </div>

          <div className='flex flex-col gap-1.5 mb-5'>
            <label className='pl-1.5 text-[14px] font-medium'>Category</label>
            <input 
              type="text" 
              placeholder='Designer, dev, etc'
              required 
              className='bg-[#121212] h-[51px] w-full lg:w-[400px] px-4 rounded-md'
              value={taskCat}
              onChange={(e)=> setTaskCat(e.target.value)}
            />
          </div>
        </div>


        {/* RIGHT SIDE */}
        <div className="w-full lg:w-auto">
          
          <div className='flex flex-col gap-1.5 mb-5'>
            <label className='pl-1.5 text-[14px] font-medium'>Description</label>
            <textarea 
              placeholder='Type...'
              required 
              className='bg-[#121212] p-5 h-[200px] w-full lg:w-[400px] rounded-md'
              value={taskDecp}
              onChange={(e)=> setTaskDecp(e.target.value)}
            />
          </div>

          <button 
            className='bg-[#8DFFA6] mt-2 text-black font-medium h-[51px] w-full lg:w-[400px] px-4 rounded-md'
          >
            Create Task
          </button>

        </div>

      </form>
    </div>
  )
}

export default Adminform
