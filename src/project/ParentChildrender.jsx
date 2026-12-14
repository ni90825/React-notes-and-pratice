import React, { memo, useCallback, useState } from 'react'

const ChildA = memo(({ counterval, change }) => {
    console.log("render A")
    return (
        <>
            <div>{counterval}</div>
            <button onClick={() => {
                change()
            }}>change</button>
        </>
    )
})

const ChildB = memo(({ theme, change }) => {
    console.log("render B")
    return (
        <>
            <div>{theme}</div>
            <button onClick={() => {
                change()
            }}>change</button>
        </>
    )
})
const ParentChildrender = () => {
    const [counter, setCounter] = useState(0);
    const [theme, setTheme] = useState("light");

    const handle = useCallback(() => {
        setCounter((prev) => prev + 1)
    }, [])
    const handletheme = useCallback(() => {
        setTheme((prev) => {
            return prev === "light" ? "dark" : "light"
        })
    }, [])
    return (
        <>
            <ChildA counterval={counter} change={handle}></ChildA>
            <ChildB theme={theme} change={handletheme}></ChildB>
        </>
    )
}

export default ParentChildrender