import React, { useEffect, useState } from 'react';
import './App.css';
import Picture from './Components/useState';

function App() {
  let [symbol, setSymbol] = useState('X')
  let [symbolArr, setSymbolArr] = useState(Array(9).fill(null))
  let [winner, setWinner] = useState('')
  let [moves, setMoves] = useState([])
  let [change, setChange] = useState([])

  // checking the winner

  function checkWinning() {
    let win = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ]
    
    for(let i = 0; i < win.length; i++) {
      let line = win[i]
      if(symbolArr[line[0]] && symbolArr[line[0]] === symbolArr[line[1]] && symbolArr[line[0]] === symbolArr[line[2]]) {
        setWinner({logic : line,sym : symbolArr[line[0]]})
      }
    }
  }
  
  // if something update or change in symbolArr it run the checkwinning

  useEffect(() => {
    checkWinning()
  },[symbolArr])

  // This is game board rendering function

  function Board(move) {

    return move.map((val, ind) => (
      <li key={ind} style={{ backgroundColor: winner && (winner.logic[0] == ind || winner.logic[1] == ind || winner.logic[2] == ind) ? 'green' : winner && !val ? 'gray' : 'white'}}
        onClick={(e) => {
          if(e.target.textContent || winner) return
          
          symbol === "O" ? setSymbol('X') : setSymbol('O')
          
          if(change.length > 0) {
            setMoves([...change, {index: ind, sym: symbol}])
            setChange([])
          } else {
            setMoves([...moves, {index: ind, sym: symbol}])
          }
          
          setSymbolArr(prev => {
            let newArr = [...prev]
            newArr[ind] = symbol
            return newArr
          })
        }}>
        {val}
      </li>
    ))
  }
  
  /// Rendering the Game component

  return (
    <div className='main'>
      <div className='board'>
        <h1>Tic-Tac-Toe</h1>
        <p style={{backgroundColor : winner ? 'green' : ''}}>Player: {winner ? `Winner is ${winner.sym}` : symbol}</p>
        <ul>
          {Board(symbolArr)}
        </ul>
        <button className="resetButton" onClick={() => {
          setSymbolArr(Array(9).fill(null))
          setMoves([])
          setWinner('')
        }}>
          Restart
        </button>
      </div>
      
        {/* rendering the Move buttons */}

      <div className='history'>
        <h1>History</h1>
      
        {moves.map((value, ind) => (
          
          <li key={ind}> 
            <button style={{background:'white'}} onClick={() => {
              let moveArr = moves.slice(0, ind + 1)
              setChange([...moveArr])
              setSymbol(moveArr[moveArr.length - 1].sym === 'X' ? 'O' : 'X')
              setSymbolArr(prev => 
                prev.map((val, i) => {
                  let isMove = moveArr.find(m => m.index === i)
                  return isMove ? isMove.sym : null
                })
              )
              setWinner('')
            }}>
              Go to move #{ind + 1}
            </button>
          </li>
        ))}
      </div>
    </div>
  )
}


export default App;