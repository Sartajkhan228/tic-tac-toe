import React, { useState } from 'react'
import Squares from './Squares'

const Board = ({ xIsNext, squares, onPlay }) => {


    const handleClick = (i) => {

        if (calculateWinner(squares) || squares[i]) {
            return;
        }

        const textSquares = squares.slice();

        if (xIsNext) {
            textSquares[i] = "X"
        } else {
            textSquares[i] = "O"
        }
        onPlay(textSquares)

    }

    const winner = calculateWinner(squares);
    let status;
    if (winner) {
        status = <h5>🎉 Congratulations you are winner {winner}</h5>
    } else {
        status = 'Next player : ' + (xIsNext ? "X" : "O")
    }

    return (

        <div className='border w-max p-5'>
            <div className='mb-1.5 font-bold'>{status}</div>
            <div className='flex gap-1.5'>
                <Squares onSquareClick={() => handleClick(0)} value={squares[0]} />
                <Squares onSquareClick={() => handleClick(1)} value={squares[1]} />
                <Squares onSquareClick={() => handleClick(2)} value={squares[2]} />
            </div>
            <div className='flex gap-1.5 mt-1.5 mb-1.5'>
                <Squares onSquareClick={() => handleClick(3)} value={squares[3]} />
                <Squares onSquareClick={() => handleClick(4)} value={squares[4]} />
                <Squares onSquareClick={() => handleClick(5)} value={squares[5]} />
            </div>
            <div className='flex gap-1.5'>
                <Squares onSquareClick={() => handleClick(6)} value={squares[6]} />
                <Squares onSquareClick={() => handleClick(7)} value={squares[7]} />
                <Squares onSquareClick={() => handleClick(8)} value={squares[8]} />
            </div>

        </div>
    )
}

export default Board;

const calculateWinner = (squares) => {

    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i]
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a]
        }
    }
    return null;
}

