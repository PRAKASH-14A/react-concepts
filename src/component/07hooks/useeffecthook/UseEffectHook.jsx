import React, { useEffect, useState } from 'react'

const UseEffectHook = () => {

  const [count, setCount] = useState(0)

  const [val, setVal] = useState(10)

  const fdata=()=>{
    console.log("fdata function");
  }

  // useEffect(()=>{
  //   fdata()
  // },[])

  // useEffect(()=>{
  //   fdata()
  // },[count])

  useEffect(()=>{
    fdata()
  },[count, val])
  return (
    <center>
      <div style={{backgroundColor: "lightcoral"}}>
        <h1>UseEffectHomeHook</h1>
        <h2>{count}</h2>
        <p>{val}</p>
        <button onClick={()=>setCount(count+1)} style={{width: "80px", height: '30px', borderRadius: '30%', backgroundColor: 'lightgrey', border: 'none', marginBottom: '10px', cursor: 'pointer', fontSize: '15px', color: 'darkgoldenrod', marginRight: '20px'}}>Update</button>
        <button onClick={()=>setVal(val+10)} style={{width: "80px", height: '30px', borderRadius: '30%', backgroundColor: 'lightgrey', border: 'none', marginBottom: '10px', cursor: 'pointer', fontSize: '15px', color: 'darkgoldenrod'}}>Update</button>
      </div>
    </center>
  )
}

export default UseEffectHook