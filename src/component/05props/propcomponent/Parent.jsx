import Child from "./child"

const Parent=()=>{
    return(

        <div>
           <Child name="Dev" age={22} email="dev@gmail.com"/> 
           <Child name="Prakash" age={21} email="prakash@gmail.com"/> 
           <Child name="Soumya" age={82} email="soumya@gmail.com"/> 
        </div>
    )
}

export default Parent