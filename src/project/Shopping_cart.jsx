import React, { useEffect, useReducer, useRef, useState } from 'react'
import products from "../assets/dataset"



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

const Shopping_cart = () => {
    const [product_cart, dispatch] = useReducer(reducer_function, {});
    let total_price = 0;

    const handleClick = (id, proc) => {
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
                        total_price += item.price * item.quantity;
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
                <caption>Total Price : {total_price}</caption>
            </table>
        </>
    )
}

export default Shopping_cart