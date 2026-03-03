import { CiInstagram } from "react-icons/ci"
import { SiSpacex } from "react-icons/si"
import DENJI from "../../asset/denji.jpg"
const Icons_implement=()=>{
    return(
        <div>
            <SiSpacex size={100} color="red"/>
        <CiInstagram size={100} fill="blue"/>
        <img src={DENJI} alt="" width={700} height={300}/>
        </div>
    )
    
}

export default Icons_implement