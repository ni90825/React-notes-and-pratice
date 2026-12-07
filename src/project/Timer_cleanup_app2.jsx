import React, { useEffect, useRef, useState } from 'react'

const Timer_cleanup_app2 = () => {
    const [isRunning, setIsRunning] = useState(null);
    const [timerCount, setTimerCount] = useState(0);
    const timerId = useRef(null);

    useEffect(() => {
        if (isRunning) {
            timerId.current = setInterval(() => {
                setTimerCount(prev => prev + 1);
            }, 1000)
        }

        return () => {
            if (timerId.current) {
                clearInterval(timerId.current);
            }
        }
    }, [isRunning])

    return (
        <>
            <div>{timerCount}</div>
            <button onClick={() => setIsRunning(true)}>Start</button>
            <button onClick={() => setIsRunning(false)}>Stop</button>
            <button onClick={() => setIsRunning(true)}>Resume</button>
            <button onClick={() => setTimerCount(0)}>Reset</button>
        </>
    )
}

export default Timer_cleanup_app2