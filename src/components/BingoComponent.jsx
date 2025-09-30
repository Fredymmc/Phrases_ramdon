
import { useEffect, useState } from 'react'
import phrases from   '../data/phrases.json'
import pregunta from   '../data/preg_bin.json'
import Phrase from './Phrase'
import { getRandomItem } from '../lib/utils'
import { FaShare, FaWhatsapp, FaFacebookSquare } from "react-icons/fa";
import {letB, letI, letN, letG, letO} from "../assets"
import {temAl, temAr, temEst, temGeo, logo} from "../assets"


function generateUniqueRandomNumbers(count = 75, min = 1, max = 75) {
  const numbers = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  return numbers.slice(0, count);
}

const arrayNumbers = generateUniqueRandomNumbers()

console.log(arrayNumbers)
console.log(arrayNumbers[0])
console.log(arrayNumbers[1])
console.log(arrayNumbers[2])
console.log(arrayNumbers[3])



export const BingoComponent = ({setImg, images}) => {
  const [phrase, setPhrase] = useState(getRandomItem(phrases))
  const [question, setQuestion] = useState( pregunta[arrayNumbers[0]-1])
  const [isshow , setIsshow] = useState(false);
  // const [history, setHistory] = useState([])

  
  const [count, UseCount] = useState(0)
  
  useEffect(() => {
    UseCount(count+1)    }
  , [question])
  
function handleClick(){
    setIsshow(!isshow)
  }
  
   
  
  return (
    <div className='m-3 border-2 border-white rounded-lg shadow-lg backdrop-blur-sm'>
    <div className='p-5 bg-white/70 rounded-lg shadow-md m-2 backdrop-blur-sm text-center'>
        <div className='mb-6  flex flex-col gap-2 justify-center rounded-lg p-4 items-center   ' >

          <div className='flex justify-center mb-4 gap-4  ' >

            <div className='flex justify-center mb-4 items-center  ' >
              <img src={logo} className='w-md' alt="" />
            </div>

            <div className='flex justify-center mb-4' >
              {question.Letra === "letB" && <img className='w-xs' src={letB} alt="" />}
              {question.Letra === "letI" && <img className='w-xs' src={letI} alt="" />}
              {question.Letra === "letN" && <img className='w-xs' src={letN} alt="" />}
              {question.Letra === "letG" && <img className='w-xs' src={letG} alt="" />}
              {question.Letra === "letO" && <img className='w-xs' src={letO} alt="" />}
            </div>

            <div className='flex justify-center mb-4 items-center ' >
              {question.materia === "est" && <img className='w-54 h-35' src={temEst} alt="" />}
              {question.materia === "alg" && <img className='w-54 h-35' src={temAl} alt="" />}
              {question.materia === "geo" && <img className='w-54 h-35' src={temGeo} alt="" />}
              {question.materia === "ari" && <img className='w-54 h-35' src={temAr} alt="" />}
            </div>

          </div>          
          
        <h2 className='text-5xl/tight font-bold text-center mb-4  '>   {question.Pregunta}  </h2>
       
        <button type='button'        
        className=' bg-gradient-to-r from-orange-700 to-orange-900 hover:bg-sky-700 text-white p-2 rounded-2xl cursor-pointer 
        flex items-center  gap-2  text-center px-4'
        onClick={() => {
          handleClick()            
        }}> Mostrar respuesta </button>
        {isshow && (  
          <p className='text-1xl' >respuesta: <span className='font-bold text-4xl' > {question.id} </span>  </p>
        )}
        
        {/* <p className='md:text-1xl' >materia: <span className='font-bold ' > {question.materia} </span>  </p> */}
        {/* <p className='md:text-1xl' >letra: <span className='font-bold ' > {question.Letra} </span>  </p> */}
        <div>
        <button 
        type='button'        
        className=' bg-gradient-to-r from-sky-800 to-indigo-800 hover:bg-sky-700 text-white px-4 p-1.5 rounded-2xl cursor-pointer flex items-center  gap-2 '
        onClick={() => {      
            
            setQuestion(pregunta[arrayNumbers[count]-1])             
            setImg(getRandomItem(images))
            setIsshow(false)  
           
                   
        }}
        > <FaShare className='size-4' /> Siguiente balota</button>
        </div>
    </div>
        
        <div className='pt-5 flex flex-row items-center justify-between m3' >
          
        {/* <div className='flex  items-center gap-2 ml-4 text-2xl ' >
          <a href="https://www.facebook.com/">
         <FaFacebookSquare className='size-8 text-sky-800'/> </a>
         <a href="https://wa.me/send?phone=573003797310&text=Deseo%20conocer%20mas%20frases">
         <FaWhatsapp className='size-8 text-green-600'/> </a>
        </div> */}
        </div>
    </div>
    </div>
  )
}

export default BingoComponent