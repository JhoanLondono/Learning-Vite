import { useContext } from "react"
import { Context } from "../../Context/Context"
import './CartContent.css'

const CartElements = () => {
    const {cart, setCart} = useContext(Context)

    const deleteProducts=(id) => {
        const foundId=cart.find((Element) => Element.id === id)
        const newCart=cart.filter((Element) => {
            return Element !== foundId
        })
        setCart(newCart)
    }
    return cart.map((product) => {
        return (
        <div className="product-card-container" key={product.id}>
            <img src={product.img} alt="product-card" />
            <h3>{product.name}</h3>
            <h4>{product.price}</h4>
            <button className="cart-delete-product" onClick={() => deleteProducts(product.id)}>Eliminar</button>
        </div>
        ) 
    })
  
}

export default CartElements
