import React from 'react'
import { useState } from 'react'
import phrases from   '../data/phrases.json'
import Phrase from './Phrase'
import { getRandomItem } from '../lib/utils'
import { FaShare, FaWhatsapp, FaFacebookSquare } from "react-icons/fa";

const Card = ( {setImg, images} ) => {
    const [phrase, setPhrase] = useState(getRandomItem(phrases))
  return (
    <div className='m-3 border-2 border-white rounded-lg shadow-lg backdrop-blur-sm'>
    <div className='p-5 bg-white/70 rounded-lg shadow-md m-2 backdrop-blur-sm text-center'>
        <Phrase phrase={phrase} />   
        
        <div className='pt-5 flex flex-row items-center justify-between m3' >
          <div>
        <button 
        type='button'        
        className=' bg-gradient-to-r from-sky-800 to-indigo-800 hover:bg-sky-700 text-white px-4 p-1.5 rounded-2xl cursor-pointer flex items-center  gap-2 '
        onClick={() => {
            setPhrase(getRandomItem(phrases))
            setImg(getRandomItem(images))
        }}
        > <FaShare className='size-4' /> New Phrase</button>
        </div>
        <div className='flex  items-center gap-2 ml-4 text-2xl ' >
          <a href="https://www.facebook.com/">
         <FaFacebookSquare className='size-8 text-sky-800'/> </a>
         <a href="https://wa.me/send?phone=573003797310&text=Deseo%20conocer%20mas%20frases">
         <FaWhatsapp className='size-8 text-green-600'/> </a>
        </div>
        </div>
    </div>
    </div>
  )
}

export default Card