import React from 'react'

const Card = ({ bgColor, title, subtitle , num }) => {
  return (
    <div>
        <div className={`h-[140px] w-[256px] rounded-xl  p-3 flex flex-col justify-between`}
        style={{backgroundColor: bgColor}}
        >
            <div>
                <h2 className='text-[18px] font-bold'>{title}</h2>
                <p className='text-[14px] font-medium text-white/52'>{subtitle}</p>
            </div>

            <h2 className='text-[40px] font-medium' >{num}</h2>
        </div>


    </div>
  )
}

export default Card
