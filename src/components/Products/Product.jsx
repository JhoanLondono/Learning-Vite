import { useState, useEffect } from "react"
import './Product.css'

const Product = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
        fetch("data.json")
        .then((response) => response.json())
        .then((data) => setProducts(data))
    }, [])
    return products.map((product) => {
        return(
            <div className="card" key={product.id}>
                <img src={product.img} alt="img-product-card" />
                <h3>{product.name}</h3>
                <h4>{product.price}</h4>
                <button>Buy</button>
            </div>
        )
    })
}

export default Product
