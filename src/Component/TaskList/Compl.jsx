import React from 'react'

const Compl = ({data}) => {
  return (
    <div>
      <div className='w-[95%] h-[86px] border border-green-300 bg-[#151515] ml-5 rounded-xl mb-4 pl-5 pr-10 flex items-center justify-between
      transition-all duration-200 hover:bg-[#1d1d1d] hover:scale-[1.02] hover:shadow-xl cursor-pointer'>
        <div>
            <div className='flex gap-2'>
                <p>{1}</p>
                <p className='text-[16px] font-bold'>{data.taskTitle}</p>
            </div>
            <p className='text-[14px] font-medium text-white/52 pl-4 mt-1'>{data.taskDescription}</p>
        </div>

        <div className='flex gap-6'>
            <div className='flex items-center gap-2'> 
                    <div className='h-2 w-2 rounded-full bg-red-400'></div>
                    <p className=' text-[14px]'>{data.category}</p>
                </div>

                <div className='flex items-center gap-2'>
                    <div className='h-2 w-2 rounded-full bg-green-300'></div>
                    <p className='text-white/52 text-[14px] mr-2'>{data.taskDate}</p> 
                </div>

            <div className='flex gap-4'>
                <button className='w-[120px] h-10 bg-[#91fe78] rounded-xl text-gray-800 cursor-pointer font-medium'>Completed</button>
            </div>
        </div>      

      </div>
    </div>
  )
}

export default Compl
