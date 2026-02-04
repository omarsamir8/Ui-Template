import './About.css'
import Image from "next/image";

function About(){
    return (
        <>
        <div className="about">
            <h3>Product Details</h3>
            <Image src="/Assets/AboutImg.jpg" alt="My Example Image" width={400} height={300}/>
        </div>
        </>
    )
}
export default About;