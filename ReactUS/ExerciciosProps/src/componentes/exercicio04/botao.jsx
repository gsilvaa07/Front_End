import "./botao.css"

const Botao = ({texto, cor}) => {
    return(
        <button style={{backgroudColor: cor}}>{texto}</button>
    )
}

export default Botao