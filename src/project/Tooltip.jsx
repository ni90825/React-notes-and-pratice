import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

const styles = {
    button: {
        display: "inline-block",
        width: "110px",
        padding: "10px 18px",
        backgroundColor: "#1a7f37",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontWeight: 600,
        cursor: "pointer",
    },
    tooltip: {
        width: "260px",
        padding: "12px 16px",
        backgroundColor: "#24292f",
        color: "#ffffff",
        borderRadius: "8px",
        fontSize: "14px",
        lineHeight: 1.5,
        textAlign: "center",
        overflowWrap: "break-word",
        boxSizing: "border-box",
    },
};

const Tooltip = () => {
    const domref = useRef(null);
    const toolTipRef = useRef(null);
    const [show, setShow] = useState(false);
    const positionEle = useRef({});

    useLayoutEffect(() => {
        const rect = domref.current.getBoundingClientRect();
        positionEle.current["xpos"] = rect.left;
        positionEle.current["ypos"] = rect.top;
        toolTipRef.current.style.position = "relative";
        toolTipRef.current.style.top = `${positionEle.current["ypos"] + 10}px`;
        toolTipRef.current.style.left = `-${Number(window.getComputedStyle(domref.current).width.slice(0, -2)) + ((window.getComputedStyle(toolTipRef.current).width.slice(0, -2)) / 2)}px`;

        if (show) {
            toolTipRef.current.style.visibility = "visible"
        } else {
            toolTipRef.current.style.visibility = "hidden"
        }
    }, [show])


    return (
        <>
            <span style={styles.button} ref={domref} onMouseOver={(event) => {
                setShow(true)
            }} onMouseLeave={() => {
                setShow(false)
            }}>Hover me</span>
            <span style={styles.tooltip} ref={toolTipRef}>
                Tooltip hovered , please check hovvvvvvvvvvvvvvvvvver
            </span>
        </>
    )
}

export default Tooltip