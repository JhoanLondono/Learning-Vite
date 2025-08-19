import Banner from "../banner/banner"
import Navbar from "../Navbar/Navbar"
import Product from "../Products/Product"

const Home = () => {
    return(
        <>
        <Navbar/>
        <Banner/>
        <div className="product-card-container">
        <Product/>
        </div>
        </>
    )
}
export default Home