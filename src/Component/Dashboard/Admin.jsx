import Header from '../layers/Header'
import TaskList from '../TaskList/TaskList'
import TaskCard from '../layers/TaskCard'
import Adminform from '../layers/Adminform'
import { useContext } from 'react'
import { AuthContext } from '../../Context/Authprovider'

const Admin = ({ changeUser }) => {

  const [userData , setUserData] = useContext(AuthContext)
  
  return (
    <div className='p-10'>
      <Header  changeUser={changeUser} />

    <div className='h-[510px] rounded-xl w-full bg-[#0D0D0D]  p-5 flex gap-4'>
        <div className='h-[470px] w-[980px] bg-[#151515] rounded-xl p-5'>
            <div>
                <h2 className='text-xl font-bold mb-4 text-white/52' >Create Task</h2>
                <Adminform />
            </div>
        </div>


        {/* card  */}
        <div>

          <div className='w-full h-[86px] bg-[#121212]  rounded-xl mb-4 pl-5 pr-10 flex items-center justify-between
          transition-all duration-200 hover:bg-[#1d1d1d] hover:scale-[1.02] hover:shadow-xl cursor-pointer'>

            <div>
                <div className='flex gap-2'>
                    <p className='text-[16px] pl-4 font-bold text-white/52'>Name</p>
                </div>
            </div>

            <p>panding</p>

            <div className='flex gap-6'>
                <div className='flex items-center gap-2'>
                    <div>Completed</div>
                </div>
            </div>
        </div>


        <div id='admintask' className='h-[368px] w-[490px] bg-[#151515] rounded-xl p-5 overflow-y-auto overflow-x-hidden scrollbar-thin '>

          {userData.map((e , idx)=>{

            return(

              <div key={idx} className='w-full h-[86px] bg-[#121212]  rounded-xl mb-4 pl-5 pr-10 flex items-center justify-between
              transition-all duration-200 hover:bg-[#1d1d1d] hover:scale-[1.02] hover:shadow-xl cursor-pointer'>


                <div>
                    <div className='flex gap-2'>
                        <p className='text-[16px] font-bold text-white/52'>{e.firstName}</p>
                    </div>
                </div>

                <p className='text-yellow-200'>{e.taskCounts.active}</p>

                <div className='flex gap-6'>
                    <div className='flex items-center gap-2'>
                        <div className='text-green-300'>{e.taskCounts.completed}</div>
                    </div>

                </div>


              </div>

            )
          })}
          
            
        </div>

        </div>


    </div>
    </div>
  )
}

export default Admin
