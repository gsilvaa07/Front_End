import { useContext } from "react"
import { UsuarioContext } from "../../context/UsuarioContext"

const Perfil = () => {
    // context - destructuring
    const {usuario} = useContext(UsuarioContext)//state global
    //satates e variaveis
    const [novoUsuario, setNovoUsuario] = useState()//state é local

    //ciclo de vida e funções

    //jsx
    return(
        <div>
        <h2>Página de Perfil ({usuario})</h2>

        <input type="text"
        placeholder="Digite um Novo Usuário" />

        <input type="text"
         placeholder="Digite o novo usuário"
         onChange={(e) => {
            setNovoUsuario(e.target.value)
         }}
        
        />

        <button
            Onclick={() => {
              setUsuario("Pedro")
            }}
         />Trocar Usuário
         <p>Novo Usuário: <strong>{novoUsuario}</strong></p>
        </div>
    )
}

export default Perfil