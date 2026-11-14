import React from 'react';
import {useState} from 'react'

const Searchablelist = () => {
    const fruits = [
        "apple",
        "Banana",
        "Mango",
        "Orange",
        "Strawberry",
        "Grapes",
        "Pineapple",
        "Watermelon",
        "Watermelon1",
        "Papaya",
        "Kiwi"
    ];

    const [textinput,setTextInput]= useState("");

    return (
        <div>
            <input type="text" value={textinput} onChange={(event)=> setTextInput(event.target.value)}/> 
            {
                fruits.filter((fruit)=> fruit.toLowerCase().startsWith(textinput.toLowerCase())).map((fruitfilter)=> <div key={fruitfilter.slice(0, 2)}>{fruitfilter}</div>)
            }
        </div>
    )
}

export default Searchablelist
