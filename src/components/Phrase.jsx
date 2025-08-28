import React from 'react'

const Phrase = ( {phrase}) => {
  return (
    <div className='mb-6'>
        <h2 className='text-xl/9 font-bold text-center mb-4 '> <span className=' text-4xl text-sky-800 ' >"</span>  {phrase.phrase}  <span className=' text-4xl text-indigo-800 ' >"</span></h2>
        <p className='md:text-1xl' >Author: <span className='font-bold ' > {phrase.author} </span>  </p>
    </div>
  )
}

export default Phrase