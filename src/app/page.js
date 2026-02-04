import About from "./components/About/About";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import Products from "./components/Products/Products";
import RatingAndReviews from "./components/Rating&Reviews/Rating&Reviews";
import SingleProduct from "./components/SingleProduct/SingleProduct";


export default function Home() {
  return (
    <>
    <div className="Home">
      <Navbar/>
      <About/>
      <SingleProduct/>
      <RatingAndReviews/>
      <Products/>
      <Footer/>
    </div>
    </>
  );
}
