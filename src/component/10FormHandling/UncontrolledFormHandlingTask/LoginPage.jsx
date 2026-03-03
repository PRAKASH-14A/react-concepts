import { useRef } from "react";

const LoginPage=()=>{

    const userData = useRef({
        userName: 'prakash',
        password: null,
    })

    console.log(userData);
    console.log(userData.current.userName);

    const handleForm =(e)=>{
        e.preventDefault()

        console.log();
    }

    return(
        <div className="main-box" >
            <div className="center-box">
                <div className="left">
                    <h1>Login</h1>
                    <p>Enter detailes to log-in</p>
                    <form onSubmit={handleForm}>

                        <input type="text" placeholder="Username" ref={userData}/>
                        <input type="text" placeholder="Password"/>
                        <br />

                        <button>Submit</button>
                    </form>
                </div>
                <div className="right">

                </div>
            </div>
        </div>
    )
}

export default LoginPage