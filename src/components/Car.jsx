import React from 'react'
import CarMode from './CarMode'

const Car = ({name,model,color,year}) => {
  return (
    <>
   <h1>Car:</h1>
   <p>the name: {name}</p>
   <p>the model: {model}</p>
   <p>the color: {color}</p>
   <p>the year: {year}</p>
   <CarMode/>
    </>
  )
}

export default Car
