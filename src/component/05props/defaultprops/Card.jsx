const Card=({user: {username='User', age=10}})=>{
    // console.log(user);

    return(
        <div>
            <h1>{username}</h1>
            <h2>{age}</h2>
            <hr />
        </div>
    )

}

export default Card