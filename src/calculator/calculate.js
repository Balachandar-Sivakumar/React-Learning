import React from "react";
// import { useState,useContext } from "react";

export const keys = [
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
];

// calculating the inputs
export function calculate(value, setValue) {
    let tokens = [];
    let currentNumber = "";

    for (let i = 0; i < value.length; i++) {
        // If character is number or decimal, build the number
        if (Number(value[i]) || value[i] === ".") {
            currentNumber += value[i];
        }
        // If character is operator
        else {
            tokens.push(Number(currentNumber));
            tokens.push(value[i]);
            currentNumber = "";
        }
    }

    // Push last number
    if (currentNumber) {
        tokens.push(Number(currentNumber));
    }

    while (tokens.length > 1) {
        for (let i = 0; i < tokens.length; i++) {
            // Handle multiplication and division first
            if ("*/".includes(tokens[i])) {
                const result =
                    tokens[i] === "*"
                        ? tokens[i - 1] * tokens[i + 1]
                        : tokens[i - 1] / tokens[i + 1];

                tokens.splice(i - 1, 3, result);
                break;
            }

            // Handle addition and subtraction
            if ("+-".includes(tokens[i])) {
                const result =
                    tokens[i] === "+"
                        ? tokens[i - 1] + tokens[i + 1]
                        : tokens[i - 1] - tokens[i + 1];

                tokens.splice(i - 1, 3, result);
                break;
            }
        }
    }

    // Set final calculated value
    setValue(tokens[0]);
}

// Remove the last characte

export function removeValue(value, setValue) {
    setValue(value.slice(0, -1));
}
