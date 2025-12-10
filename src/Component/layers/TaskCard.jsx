import React from 'react'

const TaskCard = () => {
  return (
    <div>
      <div className='w-[95%] h-[86px] bg-[#151515] ml-5 rounded-xl mb-4 pl-5 pr-10 flex items-center justify-between
      transition-all duration-200 hover:bg-[#1d1d1d] hover:scale-[1.02] hover:shadow-xl cursor-pointer'>
        <div>
            <div className='flex gap-2'>
                <p>{1}</p>
                <p className='text-[16px] font-bold'>Ui Ux</p>
            </div>
            <p className='text-[14px] font-medium text-white/52 pl-4 mt-1'>Work on web ui</p>
        </div>

        <div className='flex gap-6'>
            <div className='flex items-center gap-2'>
                <div className='h-2 w-2 rounded-full bg-red-400'></div>
                <p className=' text-[14px]'>High</p>
            </div>

            <div className='flex items-center gap-2'>
                <div className='h-2 w-2 rounded-full bg-green-300'></div>
                <p className='text-white/52 text-[14px]'>2.12.25</p> 
            </div>
        </div>

      </div>
    </div>
  )
}

export default TaskCard
