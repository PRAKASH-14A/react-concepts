const TernaryRender=()=>{
    let value = false

    let per = 54

    let theme = "dark"

    return(
        <div>
            {value? <h1>Hello</h1>: <h1>Bye</h1> }

            {per>90? <h1>A Grade</h1>: (per>80 && per<90)? <h1>B Grade</h1>: (per>70 && per<60)? <h1>C Grade</h1>: <h1>Fail Grade</h1>}

            <h1 style={theme==="dark"?{backgroundColor:"darkgray", color:"lavender"}: {backgroundColor:"lavender", color:"darkgray"}}>Text</h1>


            <div className={`box ${theme==="dark"? "dark": "light"}`}>THEME</div>
        </div>
    )
}

export default TernaryRender