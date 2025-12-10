import React from 'react'
import TaskCard from '../layers/TaskCard'
import Accpt from './Accpt'
import New from './New'
import Faild from './Faild'
import Compl from './Compl'

const TaskList = ({data}) => {
  
  return (
    <div className="h-[300px]  overflow-y-scroll pr-3 space-y-3 mt-5">
      {data.tasks.map((e , idx)=>{
        if(e.active){
          return(<Accpt key={idx} data={e} />)
        }

        if(e.newTask){
          return(<New key={idx} data={e} />)
        }

        if(e.failed){
          return(<Faild key={idx} data={e} />)
        }

        if(e.completed){
          return(<Compl key={idx} data={e} />)
        }

      })}
    </div>
  )
}

export default TaskList