import { useState } from "react"
import Card from "./components/Card"
import { getRandomItem } from "./lib/utils"
import {img1, img2, img3, img4, img5, img6 } from "./assets"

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

function App() {

  // const [color, setColor] = useState(getRandomItem(colors))
  const [img, setImg] = useState(getRandomItem(images))
  
  const styles = {
    backgroundImage: `url(${img})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'background-image 0.5s ease-in-out',
    
  }

  return (    
      <div className={`min-h-dvh  grid place-content-center px-4`}
      style={styles}> 
      <div className="text-center  flex  items-center justify-center text-sm" >   
          <p className=" text-gray-300 bg-gray-900/40 p-2 px-4 text-sm rounded-2xl"  >  Da click en <span className="text-sky-400">  New Phrase </span>  y descubre nuevas frases</p> </div>
        
        <Card setImg={setImg} images={images}/>
        
        <div className="text-center  flex  items-center justify-center text-sm" >   
          <p className=" text-gray-300 bg-gray-900/40 p-2 px-4 text-sm rounded-2xl"  >   By Fredy Mauricio Mendez - Academlo</p> </div>
        
      </div>   
  )
}

export default App
