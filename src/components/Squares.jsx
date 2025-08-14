
const Squares = ({ value, onSquareClick }) => {

    return (

        <button onClick={onSquareClick} className='border w-16 h-16 text-5xl font-bold'>{value}</button>
    )
}

export default Squares