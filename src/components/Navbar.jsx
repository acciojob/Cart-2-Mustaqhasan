import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const Navbar = () => {
    const {state}=useContext(CartContext);

    const totalItems=state.cart.reduce((total,item)=>total+item.quantity,0)

  return (
    <nav>
        <h2>My Shopping Cart</h2>
        <h3 id='nav-cart-item-count'>Cart Items: {totalItems}</h3>
    </nav>
  )
}

export default Navbar
