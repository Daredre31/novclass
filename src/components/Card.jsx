import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa"

const Card = ({number , sub , body , link}) => {
  return (
    <div className='p-10'>
                <h1 className='
                  text-2xl
                  font-bold
                  text-[grey]'>{number}</h1>
                <h3>{sub}</h3>
                <p>{body}</p>
                <a href="#">{link} <FaLongArrowAltRight /></a>
            </div>
  )
}

export default Card