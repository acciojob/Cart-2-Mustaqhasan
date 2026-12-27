import { createContext, useReducer } from "react";
import cartReducer, { initialState } from "../reducer/cartReducer";
import React from "react";
export const CartContext=createContext(null);

export function CartProvider({children}){
    const [state,dispatch]=useReducer(cartReducer,initialState);

    return(
        <CartContext.Provider value={{state,dispatch}}>
            {children}
        </CartContext.Provider>
    )
}
