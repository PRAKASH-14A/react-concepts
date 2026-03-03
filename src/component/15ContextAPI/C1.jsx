import React, { useContext } from 'react'
import { GlobalContext } from './ContextAPI'
import C2 from './C2';

const C1 = () => {
     
    // no destructing in function block
    // use context api
    // use   useContext(Name oF GLobalContext)

    const res = useContext(GlobalContext)
    console.log(res);
    
  return (
    <div><C2/></div>
  )
}

export default C1