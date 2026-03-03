import { VscGlobe } from "react-icons/vsc";
import {useRef} from "react"
import { toast } from "react-toastify";

const UncontrolledFormHandling=()=>{

    const usernameRef = useRef (null)

    const handleForm=(e)=>{
        e.preventDefault()
        // console.log(usernameRef.current.value);
        // usernameRef.current.value

        const userName = usernameRef.current.value
        if(!userName){
            
            toast.error("All fields are required", {
                position: "top-center",
                transition: "zoom"
    
            })
            return 
            // to stop the execution if the field is empty
        }

        // console.log(e);
        console.log("Form Submitted");

    }

    return(
        <>
            <u><h1>Uncontrolled Form Handling</h1></u>
            <br />

            <form onSubmit={handleForm}>

                <input type="text" placeholder="Enter Name" ref={usernameRef}/>
                <br />
                <button>Submit</button>
            </form>
        </>
    )
}

export default UncontrolledFormHandling