// Create an application with two states: number and theme.

import { React, useState, useMemo } from 'react'

const Expensive_usememo = () => {
    // 'use no memo';
    const [number, setNumber] = useState(0);
    const [theme, setTheme] = useState("light");

    const result = useMemo(() => {
        console.log("critical")
        return number * 10;
    }, [number])

    return (
        <>
            <div>number :{result}</div>

            <div>theme :{theme}</div>

            <button onClick={() => { theme === "dark" ? setTheme("light") : setTheme("dark") }}>theme change</button>

            <button onClick={() => { setNumber((prev) => prev + 1) }}>Number Increment</button>
        </>
    )
}

export default Expensive_usememo