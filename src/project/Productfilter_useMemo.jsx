import React, { useEffect, useMemo, useRef, useState } from 'react'
import dataset from "../assets/dataset.js";
import { data } from 'react-router';

const Productfilter_useMemo = () => {
    const dataset_data = useRef([...dataset]);
    const [category_list, setCategory_list] = useState(category_Listing);
    const [selected_value, setSelected_value] = useState({ category: "", sort: "", input_value: "" })
    const [count, setCount] = useState(0);
    const filtered_data = useRef([...dataset]);

    function category_Listing() {
        const list = [];
        dataset_data.current.forEach((items) => {
            if (!list.includes(items.category)) {
                list.push(items.category)
            }
        });

        return list;
    }

    function Asc(items1, items2) {
        return items1.price - items2.price;
    }

    filtered_data.current = useMemo(() => {

        if (selected_value.category === "" && selected_value.sort === "") {
            return filtered_data.current;
        }
        console.log("expensive cal")
        let datasetfilt = [];

        dataset_data.current.forEach((items) => {
            if (items.category.toLowerCase() === selected_value.category.toLowerCase()) {
                datasetfilt.push(items);
            }
        })

        datasetfilt.sort((items1, items2) => {
            return selected_value.sort === "asc" ? Asc(items1, items2) : -1 * (Asc(items1, items2))
        })

        return datasetfilt;
    }, [selected_value.category, selected_value.sort])

    filtered_data.current = useMemo(() => {
        let datasetfilt = [...filtered_data.current];
        if (selected_value.input_value !== "") {
            datasetfilt = datasetfilt.filter((items) => {
                return items.name.substring(0, selected_value.input_value.length).toLowerCase() === selected_value.input_value.toLowerCase();
            })
        }

        return datasetfilt;
    }, [selected_value])

    return (
        <>
            <h3>Product Lisitings</h3>

            <div>
                <span>Counter: {count} </span>
                <button onClick={() => setCount((prev) => prev + 1)}>Increment Counter</button>
            </div>
            <br></br>

            <div>
                <input type='input' placeholder='Search Products' onChange={(event) => {
                    setSelected_value((prev) => {
                        return {
                            ...prev,
                            input_value: event.target.value,
                        }
                    })
                }}></input>
                <br></br>
                <select onChange={(event) => {
                    setSelected_value((prev) => {
                        return {
                            ...prev,
                            category: event.target.value,
                        }
                    })
                }}>
                    {
                        category_list.map((items) => {
                            return (
                                <>
                                    <option value={items}>{items}</option>
                                </>
                            )
                        })
                    }
                </select>
                <select onChange={(event) => {
                    setSelected_value((prev) => {
                        return {
                            ...prev,
                            sort: event.target.value
                        }
                    })
                }}>
                    {
                        ["ASC", "DESC"].map((items) => {
                            return (
                                <>
                                    <option value={items.toLowerCase()}>{items}</option>
                                </>
                            )
                        })
                    }
                </select>

                <table border="1">
                    <thead>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                    </thead>
                    {
                        filtered_data.current.map((items) => {
                            return (
                                <>
                                    <tr><td>{items.name}</td><td>{items.category}</td><td>{items.price}</td></tr>
                                </>
                            )
                        })
                    }
                </table>
            </div>
        </>
    )
}

export default Productfilter_useMemo