import React, { useEffect } from "react";
import { useRef,useState } from "react";
import './undoredo.css'

export default function UndoAndRedo() {

  const future = useRef([]);
  const history = useRef([]);
  const [value, setValue] = useState("");

  // Undo: go back to previous value
  function undo() {
   
    if (history.current.length) {
      const con = history.current.pop();
      future.current.push(value);
      setValue(con);
    }
  }

  // Redo: restore last undone value
  function redo() {
    if (future.current.length) {
      const ftu = future.current.pop();
      history.current.push(value);
      setValue(ftu);
    }
  }

  return (
    <div className="container">
    
      <button onClick={undo}>Undo</button>

      {/*  input */}
      <input
        type="text"
        value={value}
        onChange={(e) => {
          // Save current value BEFORE changing it
          history.current.push(value);

          // Clear redo stack when new typing happens
          future.current = [];

          // Update state with new input value
          setValue(e.target.value);
        }}
      />

   
      <button onClick={redo}>redo</button>
    </div>
  );
}
