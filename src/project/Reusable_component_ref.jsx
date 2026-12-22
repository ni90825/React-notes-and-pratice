import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

const Input_component = forwardRef((props, ref) => {

    const input_reff = useRef(null);
    const [inputValue, setInputValue] = useState("");

    useImperativeHandle(ref, () => {
        return {
            focus: () => {
                input_reff.current.focus();
            },
            clear: () => {
                setInputValue("");
            },
            getValue: () => {
                console.log(inputValue)
            }
        }
    }, [inputValue])

    return (
        <>
            <input ref={input_reff} type='text' placeholder='text input' onChange={(event) => {
                setInputValue(event.target.value);
            }} value={inputValue}></input>
        </>
    )
})

const Reusable_component_ref = () => {
    const input_Ref = useRef(null);
    return (
        <>
            <Input_component ref={input_Ref}></Input_component>
            <br></br>
            <button onClick={() => {
                input_Ref.current.focus();
            }}>focus</button> <br></br>
            <button onClick={() => {
                input_Ref.current.clear();
            }}>clear</button> <br></br>
            <button onClick={() => {
                input_Ref.current.getValue();
            }}>getValue</button>
        </>
    )
}

export default Reusable_component_ref