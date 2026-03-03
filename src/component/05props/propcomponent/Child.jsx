const Child=(props)=>{

    return (
        <div>
            <h1>{props.name}</h1>
            <p>Age: {props.age}</p>
            <h3>Email: {props.email}</h3>
            <br />
            <hr />
        </div>

    )
}

export default Child