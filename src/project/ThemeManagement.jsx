import React, { createContext, memo, useContext, useMemo, useState } from 'react'

var contextTheme = createContext(null);

const ThemeManagement = () => {
    const [theme, setTheme] = useState("light");
    const [counter, setCounter] = useState(0);

    console.log("theme 1")

    const memoizedValue = useMemo(() => {
        return { theme, setTheme }
    }, [theme])



    return (
        <>
            <contextTheme.Provider value={memoizedValue}>
                <Layout></Layout>
            </contextTheme.Provider>

            <button onClick={() => {
                setCounter((prev) => prev + 1)
            }}>Counter change</button>

            {counter}
        </>
    )
}

const Layout = memo(() => {
    const { theme, setTheme } = useContext(contextTheme)
    console.log("theme2")
    return (
        <>
            <button onClick={() => {
                theme === "light" ? setTheme("dark") : setTheme("light")
            }}>Theme change</button>
            <Dashboard></Dashboard>
        </>
    )
})

const Dashboard = memo(() => {
    const { theme, setTheme } = useContext(contextTheme)
    console.log("theme3")
    return (
        <>
            {theme}
        </>
    )
})


export default ThemeManagement

/*
Note: Re-render behavior in ThemeManagement
-------------------------------------------
1. When `counter` changes:
   - Only `ThemeManagement` re-renders ("theme 1").
   - Normally, when a parent re-renders, child components also re-render even if their props did not change.
   - Here we prevented unnecessary child re-renders by:
     a) Wrapping `Layout` (and `Dashboard`) with `memo(...)` so parent re-renders are skipped when props are unchanged.
     b) Wrapping the context value in `useMemo(() => ({ theme, setTheme }), [theme])` so `memoizedValue` keeps the same object reference when only `counter` changes.
   - Because neither props nor the context value reference changed, `Layout` and `Dashboard` do not re-render.

2. When `theme` changes:
   - `ThemeManagement` re-renders, and `useMemo` creates a new `memoizedValue` object because `theme` is in its dependency array.
   - Because the context `value` reference changed, React forces all `useContext(contextTheme)` consumers (`Layout` and `Dashboard`) to re-render ("theme2", "theme3"), even though they are wrapped in `memo`.
*/
