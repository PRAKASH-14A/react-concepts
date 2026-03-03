import Card from "./Card"

const DefaultPropsConcept=()=>{

    const data=[
        {
            username:"prakash",
            age: 22
        },
        {
            age: 17
        },
        {
            username: "Dev"
        }

    ]

    return (
        <div>
            {
                data.map((ele)=>{
                    return <Card user={ele} />
                })
            }
        </div>
    )
}

export default DefaultPropsConcept