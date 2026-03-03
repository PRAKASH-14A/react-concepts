import React, { useContext } from 'react'
import { GlobalContext } from './ContextAPI'

const A1 = () => {

    const res = useContext(GlobalContext)
    console.log(res);

    // Can't access the global context as it is not wrapped under the globalContext tag

  return (
    <div>A1</div>
  )
}

export default A1