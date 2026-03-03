import { Fragment } from "react"

const ReactFragments=()=>{

    const user = ['Prakash', 'Dev', 'Soumya', 'Arpita', 'Prabin']

    return(
        <>
            {/* {
                user.map((ele)=>{
                    return (
                        <>
                            <h1>{ele}</h1>
                        </>

                        
                    )
                })
            } */}

            <Fragment>
                <h1>Hii</h1>
            </Fragment>
        </>
    )
}

export default ReactFragments