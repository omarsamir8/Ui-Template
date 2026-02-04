'use client'
import { useEffect } from 'react';
import '../../globals.css'
import './SingleProduct.css';
import Image from "next/image";


function SingleProduct(){
    useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js")
  }, [])
    return (
        <>
        <div className="SingleProduct">
            <div className='P-top'>
                <h2>Home {"  "} <span style={{fontWeight:"bold",marginLeft:"10px",marginRight:"10px"}}> &gt;{"  "} </span> Our Category <span style={{fontWeight:"bold",marginLeft:"10px",marginRight:"10px"}}> {" "}&gt;{" "} </span> <span style={{color:"#8A8A8A"}}>Product Details</span></h2>
            </div>
            <div className='P-bottom'>
                <div className='p-left'>
                    <div className='MasterImg'>
                        <Image src="/Assets/P0.png" alt="My Example Image" width={400} height={300}/> 
                        <div  className='linees'>
                            <div className='line'></div>
                            <div style={{backgroundColor:"#fff"}} className='line'></div>
                            <div className='line'></div>
                            <div className='line'></div>
                        </div>  
                        <div className='arrows'>
                            <div style={{backgroundColor:"#C4C4C4"}}>&lt;</div>
                            <div>&gt;</div>  
                        </div>                    
                    </div>
                    <div className='RelatedImg'>
                        <Image src="/Assets/P1.png" alt="My Example Image" width={100} height={100}/> 
                        <Image src="/Assets/P2.png" alt="My Example Image" width={100} height={100}/> 
                        <Image style={{backgroundColor:"#020202B2"}} src="/Assets/P3.png" alt="My Example Image" width={100} height={100}/> 
                        <h3>+2</h3>
                    </div>
                </div>
                <div className='p-right'>
                    <div className='p-operat'>
                        <h2>T-shirt</h2>
                        <div className='p-icon'>
                            <i className="fa-solid fa-bag-shopping"></i>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                    </div>
                    <h5 className='p-title'>J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue</h5>
                    <div className='p-price'>
                        <h5>$300 <span>$360</span></h5>
                        <p>This price is exclusive of taxes.</p>
                    </div>
                    <p className='p-paragrah'>Lorem ipsum dolor sit , consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, diam nonummy</p>
                    <div className='p-type'>
                        <select defaultValue="type" class="form-select" aria-label="Default select example">
                            <option selected>Cotton</option>
                        </select>
                        <h5>Type</h5>
                    </div>
                    <div className='p-type'>
                        <select defaultValue="size" class="form-select" aria-label="Default select example">
                            <option selected>2XL</option>
                        </select>
                        <h5>Size</h5>
                    </div>
                    <div className='p-colors'>
                        <h2>Colors</h2>
                        <div className='colors'>
                            <div className='color'><div></div></div>
                            <div className='color'><div style={{backgroundColor:"#B8CCDA"}}></div></div>
                            <div className='color'><div style={{backgroundColor:"#988755"}}></div></div>
                            <div className='color'><div style={{backgroundColor:"#7198C8"}}></div></div>
                            <div className='color'><div style={{backgroundColor:"#5D5D5B"}}></div></div>
                        </div>
                    </div>
                    <div className='p-qnty'>
                        <div className='qnty'>
                            <h2>Quantity <span>($300.00 for Piece)</span></h2>
                            <div className='many'>
                                <div className='nty'>
                                    <h3>-</h3><h2>01</h2><h3>+</h3>
                                </div>
                                <h2 style={{fontSize:"24px"}}>$300.00</h2>
                            </div>
                        </div>
                        <button>Add To Cart <i className="fa-solid fa-bag-shopping"></i> </button>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default SingleProduct;