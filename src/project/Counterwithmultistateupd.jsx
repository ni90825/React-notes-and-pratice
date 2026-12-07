import { React, useState } from 'react'

const Counterwithmultistateupd = () => {
    const [count, setCounter] = useState(0);

    const change = (expre_list) => {
        for (let i = 0; i < expre_list.length; i++) {
            setCounter(expre_list[i]);
        }
    }


    return (
        <>
            <div>hello</div>
            <div>{count}</div>

            <br></br>

            <button onClick={() => { change([count + 1]) }}>Increment</button>
            <button onClick={() => { change([count - 1]) }}>Decrement</button>
            <button onClick={() => { change([count + 1, count + 1, count + 1]) }}>Multiple direct updates</button>
            <button onClick={() => { change([(prev) => prev + 1, (prev) => prev + 1, (prev) => prev + 1]) }}>Multiple functional updates</button>
            <button onClick={() => { change([(prev) => prev + 1, count + 1, (prev) => prev + 1]) }}>Mixed updates</button>
            <button onClick={() => { change([0]) }}>Reset</button>

        </>
    )
}

export default Counterwithmultistateupd