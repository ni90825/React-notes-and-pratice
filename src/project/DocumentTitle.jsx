import React, { useEffect, useRef, useState } from 'react'

const DocumentTitle = () => {

    const [doctext, setDocText] = useState("");
    const timerId = useRef(null);

    useEffect(() => {
        if (!doctext) {
            return;
        }

        timerId.current = setTimeout(() => {
            window.document.title = doctext;
        }, 1000)

        return () => {
            clearTimeout(timerId.current);
        }
    }, [doctext])

    return (
        <>
            <input type="text" value={doctext} onChange={(event) => {
                setDocText(event.target.value)
            }}></input>
        </>
    )
}

export default DocumentTitle