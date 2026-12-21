import React, { createContext, memo, useContext, useEffect, useReducer, useRef, useState } from 'react'
import products from "../assets/dataset"

const productContext = createContext({});

const Global_Shopping_Cart = () => {
    let total_price = { value: 0 };

    return (
        <>
            <CartProvider total_price={total_price}>
                <Shopping_cart></Shopping_cart>
                <CartTable />
            </CartProvider>
        </>)
}


const CartProvider = ({ children, total_price }) => {
    const reducer_function = (state, actions) => {
        switch (actions.type) {
            case "ADD_ITEM": {
                return { ...state, [actions.payload.id]: { ...actions.payload, quantity: 1 } }
            }

            case "REMOVE_ITEM": {
                const remove_product = { ...state };
                delete remove_product[actions.payload]
                return remove_product;
            }

            case "INCREMENT": {
                return { ...state, [actions.payload]: { ...state[actions.payload], quantity: state[actions.payload].quantity + 1 } }
            }

            case "DECREMENT": {
                return { ...state, [actions.payload]: { ...state[actions.payload], quantity: state[actions.payload].quantity - 1 } }
            }

            default: {
                return state;
            }
        }

    }

    const handleClick = (id, proc) => {
        console.log(id);
        if (proc.toLowerCase() === "add") {
            dispatch({ type: "ADD_ITEM", payload: id })
        }
        else if (proc.toLowerCase() === "remove") {
            dispatch({ type: "REMOVE_ITEM", payload: id })
        }
        else if (proc.toLowerCase() === "inc") {
            dispatch({ type: "INCREMENT", payload: id })
        }
        else if (proc.toLowerCase() === "dec") {
            dispatch({ type: "DECREMENT", payload: id })
        }
    };

    const [product_cart, dispatch] = useReducer(reducer_function, {});
    const objtopass = { dispatch, product_cart, total_price, handleClick }

    return (
        <>
            <productContext.Provider value={objtopass}>
                {children}
            </productContext.Provider>
        </>)
}


const useCart = () => {
    const { product_cart, handleClick, total_price, dispatch } = useContext(productContext); // here usecontext provide the shared memory space so we can use it , but desturucturing it create a local variable for the component and in that local variable value is passed or copy on basis of value type.
    return { product_cart, handleClick, total_price, dispatch };
}

const Shopping_cart = memo(() => {
    const { product_cart, handleClick } = useCart();
    return (
        <>
            <h3>Product Listings</h3>

            <table border="1">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((item) => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td>{item.price}</td>
                            <td>
                                <button onClick={() => {
                                    if (!product_cart[item.id]) {
                                        handleClick(item, "add")
                                    }
                                }}>

                                    {product_cart[item.id] ? "Added" : "Add to Cart"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />
        </>
    )
})

const CartTable = memo(() => {
    let { product_cart, total_price, handleClick } = useCart();

    total_price.value = 0;

    return (
        <>
            <h3>Cart</h3>

            <table border="1">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.values(product_cart).map((item) => {
                        total_price.value += item.price * item.quantity;
                        return (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>
                                    <button onClick={() => handleClick(item.id, "dec")}>-</button>
                                    <span> {item.quantity} </span>
                                    <button onClick={() => handleClick(item.id, "inc")}>+</button>
                                </td>
                                <td>
                                    <button onClick={() => handleClick(item.id, "remove")}>Remove</button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
                <caption>Total Price : {total_price.value}</caption>
            </table>
        </>
    )
})

export default Global_Shopping_Cart

// notes 

/*
* Separation of Concerns:
* Separate responsibilities such as state management and UI . means one component check state management and one component check ui 
*
* Component Composition:
* Combine these independent components to build the application.
*
* Loose Coupling:
* Instead of hardcoding UI components inside CartProvider,
* pass them through the children prop.
* This makes the provider independent of specific UI components . means we are not putting everything together i.e state management , context management and ui everything .
*
* Benefits: Reusability, flexibility and maintainability.

that's why we separate out teh context management component and ui composition component 

*/