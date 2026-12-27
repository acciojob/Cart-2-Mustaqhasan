export const initialState = {
  cart: [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mobile", price: 20000, quantity: 2 },
    { id: 3, name: "Headphones", price: 2000, quantity: 1 },
  ],
};

function cartReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case "DECREMENT":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id == action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ).filter((item)=>item.quantity>0)
      };
    
    case "REMOVE":
        return {
            ...state,
            cart:state.cart.filter((item)=>item.id != action.payload)
        }

    case "CLEAR_CART":
        return {
            ...state,
            cart:[]
        }

    default :
    return state
  }
}

export default cartReducer;