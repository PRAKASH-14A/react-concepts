import axios from 'axios'
import React, { useEffect, useState } from 'react'

function AxiosConcept() {

    const [produts, setProducts] = useState([])

    const fdata = async()=>{
        const {data} = await axios.get("https://fakestoreapi.com/products")
        setProducts(data)
    }

    useEffect(()=>{
        fdata()
    })

  return (
    <div>
        <h1>AxiosConcept</h1>
        {
            produts===0?<h1>Loading...</h1>:produts.map((ele, index)=>{
                return(
                    <h3 key={index}>{ele.title}</h3>
                )
            })
        }
    </div>
  )
}

export default AxiosConcept

// axios is a library. it is used to handle the API rest in frontend
// http methods: GET- getting data from the browers, POST- sending data to the brower, PUT- full update, PATCH- partial update, DELETE- delete all data fron the table
// 