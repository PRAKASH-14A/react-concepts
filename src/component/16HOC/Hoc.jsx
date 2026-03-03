import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'

const Hoc = () => {
  return (
    <div>
        <PetrolPump>
            <Bike name="Himalaya"/>
        </PetrolPump>
        <Bike name="RX100"/>
    </div>
  )
}

export default Hoc


// a component that takes another component as an argumnet add some extra fetures and returns it
// PetrolPump is the HOC
// inside that tag will the feture will get effected