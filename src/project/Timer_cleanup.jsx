import { React, useRef, useState } from 'react'

const Timer_cleanup = () => {
    const [timer, setTimer] = useState(0);
    const TimerId = useRef(null);

    const intervalSetFunc = () => {
        if (!TimerId.current) {
            TimerId.current = setInterval(() => {
                setTimer(prev => prev + 1)
            }, 1000)
        }
    }

    return (
        <>
            <div>{timer}</div>

            <button onClick={intervalSetFunc}>Start</button>

            <button onClick={() => { clearInterval(TimerId.current); TimerId.current = null }}>Stop</button>

            <button onClick={intervalSetFunc}>Resume</button>

            <button onClick={() => { setTimer(0) }}>Reset</button>
        </>
    )
}

export default Timer_cleanup