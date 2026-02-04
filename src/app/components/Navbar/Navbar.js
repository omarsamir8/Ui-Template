import './Navbar.css';
import Image from "next/image";
function Navbar(){
    return (
        <>
        <nav style={{width:"90%",margin:"auto"}} className="navbar navbar-expand-lg bg-white">
            <div style={{alignItems:"center"}} className="container-fluid">
                <a className="navbar-brand" href="#"><Image src="/Assets/logo.png" alt="My Example Image" width={60} height={50}/></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link" aria-current="page" href="#"><i className="fa-solid fa-house"></i> Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#"><i className="fa-solid fa-icons"></i> Our Category</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#"><i className="fa-solid fa-crosshairs"></i> About Us</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#"><i className="fa-regular fa-id-card"></i> Contact Us</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#"><i className="fa-regular fa-circle-question"></i> FAQs</a>
                    </li>
                   
                </ul>
                </div>     
            </div>
            <div className='rightside'>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <i className="fa-regular fa-bell"></i>
                    <i className="fa-regular fa-heart"></i>
                    <h5 style={{margin:"0",fontSize:"14px"}}>EN</h5><span className="arrow">&#62;</span>
                    <i className="fa-solid fa-user"></i><span className="arrow">&#62;</span>
            </div>
        </nav>
        </>
    )
}
export default Navbar