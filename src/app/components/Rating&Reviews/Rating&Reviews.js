import './Rating&Reviews.css'
function RatingAndReviews(){
    return(
        <>
        <div className="reatingandreviews">
            <div className="rating">
                <h2>Rating & Reviews</h2>
                <div className="RateDetails">
                    <div className="rateavarege">
                        <h1>4.5 <span>/5</span></h1>
                    </div>
                    <div className="rateprogress">
                        <div>
                            <i className="fa-solid fa-star"></i><h5>5</h5> <progress value={67} max="100"/> <h5>%67</h5>
                        </div>
                        <div>
                            <i className="fa-solid fa-star"></i><h5>4</h5> <progress value={15} max="100"/> <h5>%15</h5>
                        </div>
                        <div>
                            <i className="fa-solid fa-star"></i><h5>3</h5> <progress value={6} max="100"/> <h5>%6</h5>
                        </div>
                        <div>
                            <i className="fa-solid fa-star"></i><h5>2</h5> <progress value={3} max="100"/> <h5>%3</h5>
                        </div>
                        <div>
                            <i className="fa-solid fa-star"></i><h5>1</h5> <progress value={9} max="100"/> <h5>%9</h5>
                        </div>
                    </div>
                    <div className="totalrate">
                        <p>Total Reviews</p>
                        <h3>3.0K</h3>
                        <button>Add Comment <i className="fa-solid fa-comment"></i></button>
                    </div>
                </div>
            </div>
            <div className='reviews'>
                <div className='review'>
                    <div className='reviewowner'>
                        <div>
                            <h2>Alex Daewn</h2>
                            <div className='stars'> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i style={{opacity:".5"}} className="fa-solid fa-star"></i></div>
                        </div>
                        <p>4 months ago</p>
                    </div>
                    <h5>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed </h5>
                </div>
                <div className='review'>
                    <div className='reviewowner'>
                        <div>
                            <h2>Alex Daewn</h2>
                            <div className='stars'> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i style={{opacity:".5"}} className="fa-solid fa-star"></i></div>
                        </div>
                        <p>4 months ago</p>
                    </div>
                    <h5>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed </h5>
                </div>
                <div className='review'>
                    <div className='reviewowner'>
                        <div>
                            <h2>Alex Daewn</h2>
                            <div className='stars'> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i style={{opacity:".5"}} className="fa-solid fa-star"></i></div>
                        </div>
                        <p>4 months ago</p>
                    </div>
                    <h5>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed </h5>
                </div>
                <div className='review'>
                    <div className='reviewowner'>
                        <div>
                            <h2>Alex Daewn</h2>
                            <div className='stars'> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i className="fa-solid fa-star"></i> <i style={{opacity:".5"}} className="fa-solid fa-star"></i></div>
                        </div>
                        <p>4 months ago</p>
                    </div>
                    <h5>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed </h5>
                </div>
                <button>View More Comments</button>
            </div>
        </div>
        </>
    )
}
export default RatingAndReviews;