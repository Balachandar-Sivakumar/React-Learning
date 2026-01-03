import React, { useState,useEffect } from "react";
import { peoples, history } from "./data";
import GetImage from "./getImage";
import './todo.css'

// Listing the todolist

export function Scientist() {

    // Create list of scientists
    const todoList = peoples.map(people => (
        <li className="show" key={people.id}>

            {/* Scientist image */}
            <img
                className="profileImage"
                src={GetImage(people.imageId)}
                alt={people.imageId}
            />

            {/* Scientist details */}
            <p>
                <b>{people.name}</b>
            </p>
            <p>
                {people.profession} known for {people.accomplishment}
            </p>

        </li>
    ));

    return (
        <ul className="todoHolder">
            <h1>Todo List</h1>
            {todoList}
        </ul>
    );
}

// This is sharing different function to same button

export function Example() {

    return (
        <Render
            imageUpload={(data) => alert(`image ${data} clicked`)}
            videoUpload={() => alert('video button clicked')}
        />
    );

    // Component that renders buttons
    function Render({ imageUpload, videoUpload }) {
        return (
            <>
                <Button onClick={ ()=> imageUpload('test')}>Image Button</Button>
                <Button onClick={videoUpload}>Video Button</Button>
            </>
        );
    }

    // Reusable button component
    function Button({ onClick, children }) {
        return <button onClick={onClick}>{children}</button>;
    }
}

// This is history gallery

export function HistoryShow() {

    const [index, setIndex] = useState(0);   
    const [show, setShow] = useState(false); 

    // Reusable button component
    function Button({ className, onClick, children }) {
        return (
            <button className={className} onClick={onClick}>
                {children}
            </button>
        );
    }

    // Go to previous item
    function previous() {
        setIndex(index < 1 ? history.length - 1 : index - 1);
        setShow(false)
    }

    // Go to next item
    function forward() {
        setIndex(index < history.length - 1 ? index + 1 : 0);
        setShow(false)
    }

    useEffect(()=>{
      
        console.log('checking')
    },[index])

    // Toggle description
    function toggleDescription() {
        setShow(!show);
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>

            <Button className="changeButton" onClick={previous}>
                Previous
            </Button>

            <div
                style={{
                    width: '400px',
                    boxShadow: '5px 5px 5px black',
                    padding: '30px',
                    borderRadius: '20px'
                }}
            >
                <p>{index + 1} of {history.length}</p>

                <h2>
                    {history[index].name} by {history[index].artist}
                </h2>

                <Button className="descriptionBtn" onClick={toggleDescription}>
                    {show ? 'Hide' : 'Show'} description
                </Button>

                {show && <p>{history[index].description}</p>}

                <img
                    style={{ height: '200px', width: '200px' }}
                    src={history[index].url}
                    alt={history[index].alt}
                />
            </div>

            <Button className="changeButton" onClick={forward}>
                Next
            </Button>

        </div>
    );
}