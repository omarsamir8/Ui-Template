import './Products.css';
import Image from "next/image";
function Products(){
    return (
        <>
        <div className="Products">
            <h2>Similar Items</h2>
            <div className='productsContainer'>
                <div className='Product'>
                    <div className='p-img'>
                        <Image src="/Assets/o1.png" alt="My Example Image" width={100} height={50}/> 
                        <div className='offer'>25% OFF</div>
                        <div className='p-icon'>
                            <i className="fa-solid fa-bag-shopping"></i>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                    </div>
                    <div className='p-details'>
                        <div className='p-cat'>
                            <p>Dresses</p>
                            <div style={{display:"flex",alignItems:"center",gap:"5px"}}><i className="fa-solid fa-star"></i> <h5>4.5</h5> <span>(2910)</span></div>
                        </div>
                        <h2>J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..</h2>
                        <div className='p-price'>
                            <h2>AED 900</h2>
                            <div className='colors'>
                                <div></div>
                                <div style={{backgroundColor:"#333333"}}></div>
                                <div style={{backgroundColor:"#E8E8E8"}}></div>
                                <span>+2</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='Product'>
                    <div className='p-img'>
                        <Image src="/Assets/o2.png" alt="My Example Image" width={100} height={50}/> 
                        <div className='offer'>25% OFF</div>
                        <div className='p-icon'>
                            <i className="fa-solid fa-bag-shopping"></i>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                    </div>
                    <div className='p-details'>
                        <div className='p-cat'>
                            <p>Dresses</p>
                            <div style={{display:"flex",alignItems:"center",gap:"5px"}}><i className="fa-solid fa-star"></i> <h5>4.5</h5> <span>(2910)</span></div>
                        </div>
                        <h2>J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..</h2>
                        <div className='p-price'>
                            <h2>AED 900</h2>
                            <div className='colors'>
                                <div></div>
                                <div style={{backgroundColor:"#333333"}}></div>
                                <div style={{backgroundColor:"#E8E8E8"}}></div>
                                <span>+2</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='Product'>
                    <div className='p-img'>
                        <Image src="/Assets/o3.png" alt="My Example Image" width={100} height={50}/> 
                        <div className='offer'>25% OFF</div>
                        <div className='p-icon'>
                            <i className="fa-solid fa-bag-shopping"></i>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                    </div>
                    <div className='p-details'>
                        <div className='p-cat'>
                            <p>Dresses</p>
                            <div style={{display:"flex",alignItems:"center",gap:"5px"}}><i className="fa-solid fa-star"></i> <h5>4.5</h5> <span>(2910)</span></div>
                        </div>
                        <h2>J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..</h2>
                        <div className='p-price'>
                            <h2>AED 900</h2>
                            <div className='colors'>
                                <div></div>
                                <div style={{backgroundColor:"#333333"}}></div>
                                <div style={{backgroundColor:"#E8E8E8"}}></div>
                                <span>+2</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='Product'>
                    <div className='p-img'>
                        <Image src="/Assets/o4.png" alt="My Example Image" width={100} height={50}/> 
                        <div className='offer'>25% OFF</div>
                        <div className='p-icon'>
                            <i className="fa-solid fa-bag-shopping"></i>
                            <i className="fa-regular fa-heart"></i>
                        </div>
                    </div>
                    <div className='p-details'>
                        <div className='p-cat'>
                            <p>Dresses</p>
                            <div style={{display:"flex",alignItems:"center",gap:"5px"}}><i className="fa-solid fa-star"></i> <h5>4.5</h5> <span>(2910)</span></div>
                        </div>
                        <h2>J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..</h2>
                        <div className='p-price'>
                            <h2>AED 900</h2>
                            <div className='colors'>
                                <div></div>
                                <div style={{backgroundColor:"#333333"}}></div>
                                <div style={{backgroundColor:"#E8E8E8"}}></div>
                                <span>+2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='arroows'>
                <div style={{backgroundColor:"#C4C4C4"}}>&lt;</div>
                <div>&gt;</div>  
            </div> 
        </div>
        </>
    )
}
export default Products;