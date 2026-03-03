import React from 'react'
import C1 from './C1'

const PropsDrilling = () => {
    const maindata={
        username: 'gelu',
        message: 'i love you',
    }
  return (
    <div>
        PropsDrilling
        <C1 data={maindata}/>
    </div>
  )
}

export default PropsDrilling

// sending the data from the top most component to the inner most component with the help of every intermidiate component

// DIS-ADV
// 1. Data Hamper
// 2. Data Sharing less security