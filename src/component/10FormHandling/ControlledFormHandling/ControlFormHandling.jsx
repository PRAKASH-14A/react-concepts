import React, { useState } from 'react'

// controlled/uncontrolled compenet: controlling only one component with useState
// controlled/uncontrolled form-handling: controlling more then one component with useState


const ControlFormHandling = () => {

    const [formData, setFormdata] = useState({
        username: "",
        email: "",
        password: "",
        phoneno: "",
    })

    const [errors, setErrors] = useState(null)

    const handleInput=(e)=>{
        // console.log(e.target);
        // const {name, value} = e.target
        // setUsername(value)

        const {name, value} = e.target
        setErrors(null)
        setFormdata({...formData, [name]: value})
    }

    


    const handleForm=(e)=>{
        e.preventDefault()
        if(!formData.username){
            setErrors(true)
        }
        // console.log(formData);

        setFormdata({
        username: ""
    })

    console.log(formData);

    }



  return (
    <div>
        <form onSubmit={handleForm}>
            <input type="text" placeholder='username' name="username" onChange={handleInput} value={formData.username}/>

            {
                errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
            }

            {/* <input type="text" placeholder='email' name="email" onChange={handleInput} />
            <input type="text" placeholder='password' name="password" onChange={handleInput} />
            <input type="number" placeholder='number' name="phoneno" onChange={handleInput} /> */}
            <br />
            <button>Submit</button>
            <hr />
        </form>
        <h1>{formData.username}</h1>
        <h1>{formData.email}</h1>
        <h1>{formData.password}</h1>
        <h1>{formData.phoneno}</h1>
    </div>
  )
}

export default ControlFormHandling