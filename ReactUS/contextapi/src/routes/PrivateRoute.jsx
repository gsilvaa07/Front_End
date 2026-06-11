import { Children, useContext } from "react";
import { UsuarioContext } from "../context/UsuarioContext";
import { Navigate } from "react-router-dom"

//Componente de rotas privadas
const PrivateRoute = ({children}) => {
    //Recupera o state global do usuaro (vem do usuarioProvider)
    const {usuario} = useContext(UsuarioContext)

    // logado? renderiza o componente privado
    // Não logado? volta para página inicial
    return usuario ? children : <Navigate to="/" />
}

export default PrivateRoute