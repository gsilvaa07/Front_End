
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/home/Home'
import Perfil from './components/perfil/Perfil'
import Header from './components/Header/header'
import Produto from './components/produto/produto'
import CadastrarProduto from './components/produto/CadastrarProdutos'
import ListarProduto from './components/produto/ListarProduto'
import PrivateRoute from "./routes/PrivateRoute"

function App() {

  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/perfil' element={<Perfil />} />

    
      <Route path='/produto'
       element={
       <PrivateRoute>
       <Produto />
       </PrivateRoute>
      } 
      />
       

      <Route path='/cadastrarProduto' 
      element={
      <PrivateRoute>
      <CadastrarProduto />
      </PrivateRoute>
      } 
      />
      <Route path='/listar-produto' element={<ListarProduto />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;