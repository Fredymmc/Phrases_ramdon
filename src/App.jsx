import { useState } from "react"
import Card from "./components/Card"
import { getRandomItem } from "./lib/utils"
import {img1, img2, img3, img4, img5, img6 } from "./assets"
import BingoComponent from "./components/BingoComponent"

const images = [img1, img2, img3, img4, img5, img6]

// const colors = [
//   'bg-sky-300',
//   'bg-red-300',
//   'bg-green-300',
//   'bg-yellow-300',
//   'bg-purple-300',
//   'bg-pink-300',
//   'bg-indigo-300', 
//   'bg-amber-300', 
//   'bg-lime-300', 
//   'bg-emerald-300', 
//   'bg-cyan-300', 
//   'bg-violet-300'
// ]

const bg_degrades = [
  'linear-gradient(90deg,rgba(13, 84, 112, 1) 0%, rgba(110, 98, 10, 1) 100%)',
  'linear-gradient(90deg,rgba(6, 128, 43, 1) 0%, rgba(110, 68, 10, 1) 100%)',
  'linear-gradient(90deg,rgba(118, 6, 128, 1) 1%, rgba(5, 67, 94, 1) 99%)',
  'linear-gradient(90deg,rgba(13, 84, 112, 1) 0%, rgba(110, 10, 68, 1) 100%)',
  'linear-gradient(90deg,rgba(118, 6, 128, 1) 1%, rgba(110, 98, 10, 1) 99%)',
  'linear-gradient(90deg,rgba(6, 128, 43, 1) 0%, rgba(5, 67, 94, 1) 100%)',
   
]

function App() {

  
  const [img, setImg] = useState(getRandomItem(bg_degrades))
  
  const styles = {
    backgroundImage: `${img}`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'background-image 0.5s ease-in-out',
    
  }

  return (    
      <div className={`min-h-dvh  grid place-content-center px-4`}
      style={styles}> 
      {/* <div className="text-center  flex  items-center justify-center text-sm" >   
          <p className=" text-gray-300 bg-gray-900/40 p-2 px-4 text-sm rounded-2xl"  >  Da click en <span className="text-sky-400">  New Phrase </span>  y descubre nuevas frases</p> </div> */}
        
        {/* <Card setImg={setImg} images={images}/> */}
        <BingoComponent setImg={setImg} images={bg_degrades} />

        
        {/* <div className="text-center  flex  items-center justify-center text-sm" >   
          <p className=" text-gray-300 bg-gray-900/40 p-2 px-4 text-sm rounded-2xl"  >   By Fredy Mauricio Mendez - Academlo</p> </div> */}
        
      </div>   
  )
}

export default App
