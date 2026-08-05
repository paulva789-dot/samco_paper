import {motion} from "framer-motion";


interface Props{

children:React.ReactNode;

}



function Reveal({children}:Props){

return(

<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.8
}}

viewport={{
once:true
}}

>

{children}

</motion.div>

)

}


export default Reveal;