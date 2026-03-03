import { Fragment } from "react"


// to make better re-consolution process we need KEY props
const ListsAndKeys=()=>{
    const user = ['Ayush', 'Dev', 'Soumya', 'Arpita', 'Prabin', 'Sanjib']
    return(
        <>
            {
                user.map((ele, index)=>{
                    return(
                        //1.
                        // <h1 key={index}>{ele}</h1>

                        //2.
                        // <div key={index}>
                        //     <h1>{ele}</h1>
                        // </div>

                        //3.
                        // only accpets one attribute that is key
                        <Fragment key={index}>  
                            <h1>{ele}</h1>
                        </Fragment>
                    )
                })
            }
        </>
    )
}

export default ListsAndKeys