import { useContext, useState } from "react"
import { UsuarioContext } from "../../context/UsuarioContext"

const Perfil = () => {
    // contexts - destyructuring
    const {usuario, setUsuario} = useContext(UsuarioContext)
    const [novoUsuario, setNovoUsuario] = useState("")

    const login = () => {
        //pega o usuario e coloca no storage - 
        localStorage.setItem("usuario", JSON.stringify(novoUsuario))
        setUsuario(novoUsuario)
        setNovoUsuario("")//limpa os dados 
    }


    return (
        <div>
            <h2>Pagina de Perfil ({usuario})</h2>

            <input 
                type="text" 
                placeholder="digite o novo usuário"
                value={novoUsuario} 
                onChange={(e) => {
                    setNovoUsuario(e.target.value)
                }}
            />

            <button onClick={() => {
                login()
            }}
            >Entrar</button>
            <p>Novo Usuario: <strong>{novoUsuario}</strong></p>
        </div>
    )
}

export default Perfil