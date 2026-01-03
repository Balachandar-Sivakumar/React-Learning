import React from "react";

const person = {
  name: 'Gregorio Y. Zara',
  theme: {
    backgroundColor: 'black',
    color: 'pink',
    padding : '50px',
    borderRadius : '20px'
  }
};


function Picture(){
    return (
        <div style={person.theme}>
            <h1>{person.name}</h1>
            <img src="https://i.imgur.com/7vQD0fPs.jpg" alt={person.name}/>
        <ol>
            <li>Improve the videophone</li>
            <li>Prepare aeronautics lectures</li>
            <li>Work on the alcohol-fuelled engine</li>
        </ol>
        </div>
    )
}

export default Picture