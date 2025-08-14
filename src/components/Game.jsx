import React, { useState } from 'react'
import Board from './Board'

const Game = () => {

    const [xIsNext, setXIsNext] = useState(true)
    const [history, setHistory] = useState([Array(9).fill(null)])
    const [currentMove, setCurrentMove] = useState(0);
    const currentSquares = history[currentMove]

    const handlePlay = (nextSquares) => {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
        setHistory(nextHistory)
        setCurrentMove(nextHistory.length - 1)
        setXIsNext(!xIsNext)
    }

    const jumpTo = (nextMove) => {
        setCurrentMove(nextMove)
        setXIsNext(nextMove % 2 === 0)
    }

    const moves = history.map((squares, move) => {
        let description;
        if (move > 0) {
            description = "Go to move : " + move
        } else {
            description = "Go to game start again"
        }
        return (
            <li key={move}>
                <button onClick={() => jumpTo(move)} className='border rounded px-1.5 cursor-pointer'>{description}</button>
            </li>
        )
    })


    return (

        <div className='mt-7 flex justify-center items-center gap-3.5'>

            <div>
                <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
            </div>
            <div>
                <ol>{moves}</ol>
            </div>
        </div>
    )
}

export default Game;










