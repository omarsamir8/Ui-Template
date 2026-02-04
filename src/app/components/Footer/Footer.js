import './Footer.css'
import Image from "next/image";
function Footer(){
    return (
        <>
            <div className="Footer">
                <div className="info">
                    <Image src="/Assets/logo.png" alt="My Example Image" width={60} height={50}/>
                    <p>Ipsam in eos qui consequatur ab cum maxime.Soluta dolor quae Ipsam in eos qui consequatur ab .Soluta dolor quae Ipsam in eos quconsequatur ab cum maxime.Soluta dolor quae     </p>
                </div>
                <div className='help'>
                    <h2>Let Us Help</h2>
                    <ul>
                        <li>My Account</li>
                        <li>FAQs</li>
                        <li>Categories</li>
                        <li>All Products</li>
                    </ul>
                </div>
                <div className='help'>
                    <h2>Let Us Help</h2>
                    <ul>
                        <li>My Account</li>
                        <li>FAQs</li>
                        <li>Categories</li>
                        <li>All Products</li>
                    </ul>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"10px"}} className='subscripe'>
                    <h2>Send Email</h2>
                    <div style={{padding:"10px",backgroundColor:"white",display:"flex",justifyContent:"space-between",alignItems:"center",borderRadius:"12px"}} className='email'>
                        <input style={{border:"none",outline:"none"}} type='text' placeholder='Email address'/>
                        <button style={{border:"none",outline:"none",backgroundColor:"#BE968E",color:"white",height:"40px",width:"80px",borderRadius:"12px"}}>Send</button>
                    </div>
                    <div className='contactes'>
                        <h3 style={{fontSize:"16px",fontWeight:"bold",color:"white"}}>Follow Us</h3>
                        <div style={{display:"flex",gap:"20px",color:"white",cursor:"pointer"}} className='links'>
                            <i class="fa-brands fa-facebook-f"></i>
                            <i class="fa-brands fa-twitter"></i>
                            <i class="fa-brands fa-instagram"></i>
                            <i class="fa-brands fa-linkedin-in"></i>
                            <i class="fa-solid fa-phone"></i>
                            <i class="fa-brands fa-telegram"></i>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer;