import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1'

export const GlobalContext=createContext()
// variable name must start from capital letter like component
// createContext is used to create global context

const ContextAPI = () => {
    const maindata={
        username: 'gelu',
        message: 'i love you',
    }
  return (
    <div>
        <h1>ContextAPI</h1>
        <GlobalContext.Provider value={maindata}>
            <C1/>
        </GlobalContext.Provider>
        <A1/>
    </div>
  )
}

export default ContextAPI

// the data where need to access that component must passed inside the globalcontext tag
// .provider must uses to provide the value to all component
// a props must be passed to send the data to the component value={}
// the component and all the childer and grandchildren ... component can access the value but can't change the value as they are getting the value not sharing the value
// component that are called outside the globalContext tag cannot access the data
// to make a data acess to al the componrnt App component must passed under globalContext tag