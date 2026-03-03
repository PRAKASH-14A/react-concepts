import React from 'react'

const JsxExpression=()=>{
    // jsx expression is used to access the js variable or function *

    // Note --> inside the jsx expression is not possible to declare a variable but initialization is possible

    // if a function is returning a jsx eleemnt then only we called as a component, if it's not returning any jsx element then it is a simple js function 

    
    let userName = "Prakash"

    // How to use js function || How to call js function
    let demo=()=>{
        console.log("Demo Function");
    }
    
    let is_active = true
    // if(is_active){
    //     console.log("Active");
    // }else{
    //     console.log("not Active");
    // }

    let arr = ['prakash', 'deb', 'swain']
    

    // Can't use any conditional operator, for, while, do-while loop inside a jsx expression except ternary operator, map method(for loop) because react will get confused on the double brackets
    return(
        <div>
            <h1>{userName}</h1>
            {userName="deb"}
            <br />
            {userName}

            <button onClick={demo}>Click</button> {/* Synthetic Event*/}

            {/* ternary operator */}
            {
                is_active? <h1>i am safe</h1>: <h1>i am dead</h1>
            }

            {
                arr.map((user)=>{
                    return(
                        <h1>{user}</h1>
                    )
                })
            }
        </div>
    )
}

export default JsxExpression