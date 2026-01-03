import React from "react";
import { useState } from "react";
import './main.css'
import { calculate, removeValue, keys } from "./calculate";

function CalculatorUi(){

    // State to store the calculator input/value
    const [value, setValue] = useState('')

    return (
        <div className="main">

            {/* Calculator title */}
            <h1>Calculator</h1>
            
            {/* Input field to display and update value */}
            <input 
                value={value} 
                onChange={(e) => setValue(e.target.value)} 
            />

            <ul>
                {/* Clear all values */}
                <li key={'ac'} onClick={() => setValue('')}>
                    AC
                </li>

                {/* Remove last character */}
                <li key={'x'} onClick={() => removeValue(value, setValue)}>
                    {'<'}
                </li>

                {/* Calculator keys (numbers/operators) */}
                {keys.map((sym, i) => (
                    <li 
                        key={i} 
                        onClick={(e) => setValue(value + e.target.textContent)}
                    >
                        {sym}
                    </li>
                ))}

                {/* Calculate the result */}
                <li key={'='} onClick={() => calculate(value, setValue)}>
                    =
                </li>

            </ul>
        </div>
    )
}

export default CalculatorUi;