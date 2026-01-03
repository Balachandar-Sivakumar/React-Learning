import React, { use } from "react";
import './grab.css'
import { useState } from "react";

// Rendering main template

export default function Grabber(){

    const [flag,setFlag] = useState(false)

    // capturing the element id
    function loger(e){
        e.currentTarget.setPointerCapture(e.pointerId);
        setFlag(true)
    }

    // changing the position of the captured element

    function setter(e){
      if(flag){
        e.target.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        }
    }

    // releasing the capturing element
    function release(e){
        e.currentTarget.releasePointerCapture(e.pointerId)
        setFlag(false)
    }

    return <div className="main" >

        <div className="child" onPointerDown={loger} onPointerMove={setter} onPointerUp={release}></div>

        <div className="grand" onPointerDown={loger} onPointerMove={setter} onPointerUp={release}></div>

    </div>
}