import NavBar from "../Navbar/Navbar"
import CartElements from "./CartElements"
import './CartContent.css'
import CartTotal from "./CartTotal"

const CarContent = () => {
  return (
    <>
    <NavBar/>
    <CartElements/>
    <CartTotal/>
    </>
  )
}

export default CarContent