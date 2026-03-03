import React from 'react'

const PetrolPump = ({children}) => {
  return (
    <div className='w-screen h-19 bg-amber-500 text-zinc-50 flex items-center'>
        {children}
    </div>
  )
}

export default PetrolPump

// to catch the component that is going inside the hod component, destrucure the childern (children is in-built)
// which component goes inside the hoc will get applied with the features