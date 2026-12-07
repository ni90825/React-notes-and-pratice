import React, { useEffect, useState, useRef } from 'react'

const Debounced = () => {
    const [Searchtext, setSearchText] = useState("");
    const timerId = useRef(null);

    useEffect(() => {
        if (Searchtext === "") {
            return;
        }

        timerId.current = setTimeout(() => {
            console.log("hello debounce implemented")
        }, 1000)

        return () => {
            clearTimeout(timerId.current)
        }

    }, [Searchtext])

    return (
        <>
            <input type='text' onChange={(event) => {
                setSearchText(event.target.value);
            }}></input>
        </>
    )
}

export default Debounced