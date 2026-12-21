import React, { useEffect, useRef, useState } from 'react'

const useDebounce = (inputValue, delay) => {
    const timeoutId = useRef(null);
    const [debounced_value, setDebounced_value] = useState("");

    useEffect(() => {
        timeoutId.current = setTimeout(() => {
            setDebounced_value(inputValue);
        }, delay)

        return () => {
            clearTimeout(timeoutId.current)
        }
    }, [inputValue])

    return debounced_value

}

const Debounce_customhooks = () => {
    const [inputValue, setInputValue] = useState("");
    const Debounced_value = useDebounce(inputValue, 500)
    return (
        <>
            <input type='text' value={inputValue} onChange={(event) => {
                setInputValue(event.target.value);
            }}></input>

            <h1>{Debounced_value}</h1>
        </>
    )
}

export default Debounce_customhooks