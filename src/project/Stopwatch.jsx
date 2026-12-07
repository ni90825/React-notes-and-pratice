// Stopwatch using useState and useRef.

import React, { useState, useRef, useEffect } from 'react'

const Stopwatch = () => {
    const [timer, setTimer] = useState({ minute: 0, second: 0 });
    const timerId = useRef(null);

    useEffect(() => {
        timerId.current = setInterval(() => {
            setTimer((prev) => {
                const timerobj = { ...prev };
                timerobj.second = prev.second + 1;

                if (timerobj.second === 60) {
                    timerobj.minute = prev.minute + 1;
                    timerobj.second = 0;
                }

                return timerobj;
            });
        }, 1000)

        return () => {
            clearInterval(timerId.current);
        }

    }, [])

    return (
        <>
            <div>{timer.minute}:{timer.second}</div>
        </>
    )
}

export default Stopwatch