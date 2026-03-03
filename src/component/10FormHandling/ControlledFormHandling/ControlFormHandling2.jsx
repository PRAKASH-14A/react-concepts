import React, { useState } from 'react'

const ControlFormHandling2 = () => {

    const [formData, setFormdata] = useState({
        name: '',
        email:'',
        password:'',
        course:'',
    })

    const {name, email, password, course} = formData

    const handleInput=(e)=>{
        // console.log(e.target);
        const {name, value} = e.target
        // setErrors(null)
        setFormdata({...formData, [name]: value})
    }

    const handleForm=(e)=>{
        e.preventDefault()

        // write a logic to send the data to backend

        console.log(formData);

        setFormdata({
            name: "",
            email: '',
            password: '',
            course: '',
        })

        

    }

  return (
    <form onSubmit={handleForm}>
        <div>
            <input type="text" placeholder='name' name='name' value={name} onChange={handleInput}/>
        </div>
        <div>
            <input type="email" placeholder='email' name='email' value={email} onChange={handleInput}/>
        </div>
        <div>
            <input type="password" placeholder='password' name='password' value={password} onChange={handleInput}/>
        </div>
        <div>
            <label htmlFor="">course</label>
            <select name="course" id="" value={course} onChange={handleInput}>
                <option value="" selected={!course?true:false}></option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="MBA">MBA</option>
                <option value="M.Tech">M.Tech</option>
            </select>
            
        </div>
        <button>Submit</button>
    </form>
  )
}

export default ControlFormHandling2