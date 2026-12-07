import React, { useState, useEffect, useRef } from 'react'

const Throttling = () => {
    const [text, setText] = useState("");
    const timerId = useRef(null);
    const latestText = useRef("");
    const lastLoggedText = useRef("");

    useEffect(() => {
        if (text === "") {
            return;
        }

        if (!timerId.current) {
            timerId.current = setInterval(() => {
                if (latestText.current === lastLoggedText.current) {
                    clearInterval(timerId.current);
                    timerId.current = null;
                    return;
                }

                if (latestText.current !== "") {
                    console.log(latestText.current);
                }
                lastLoggedText.current = latestText.current;
            }, 1000);
        }
    }, [text]);

    return (
        <>
            <input type='text' value={text} onChange={(event) => {
                setText(event.target.value)
                latestText.current = event.target.value;
            }}></input>
        </>
    )
}

export default Throttling

// how stale closure solve by useref not by usestate ? 

// useRef keeps one single object ({ current: ... }) across all renders and mutates .current inside that same object — so any old closure pointing to it always reads the latest value.

  
// useState gives each render a different value/object, which is why old closures get stuck on the old one 