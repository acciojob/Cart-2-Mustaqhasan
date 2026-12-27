import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { state, dispatch } = useContext(CartContext);
  const totalAmount = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  return (
    <div id="main">
      <ul id="cart-items-list">
        {state.cart.map((item) => (
          <li key={item.id}>
            <h3>{item.name}</h3>
            <p id={`cart-item-price-${item.id}`}>Price: ${item.price}</p>
            <button
              id={`decrement-btn-${item.id}`}
              onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}
            >
              -
            </button>
            <span id={`cart-amount-${item.id}`}>{item.quantity}</span>
            <button
              id={`increment-btn-${item.id}`}
              onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}
            >
              +
            </button>

            <button onClick={()=>dispatch({type:"REMOVE",payload:item.id})}>
                REMOVE
            </button>
          </li>
        ))}
      </ul>

      <h2 id="cart-total-amount">Total Amount: ${totalAmount}</h2>

      <button id="clear-all-cart" onClick={()=>dispatch({type:"CLEAR_CART"})}>Clear Cart</button>
    </div>
  );
};

export default Cart;
