import React from 'react'
import C4 from './C4'

const C3 = ({data}) => {
    const updateVal = {...data, message:'i love you more'}
  return (
    <div>
        C3
        <C4 data={updateVal}/>
    </div>
  )
}

export default C3