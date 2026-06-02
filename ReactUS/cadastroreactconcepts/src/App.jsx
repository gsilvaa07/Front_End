import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './assets/pages/home/homepage'
import QuemSomosPage from './assets/pages/quemsomos/quemsomos'
import Header from './assets/componentes/header/header'
import CadastroFrutasPage from './assets/pages/cadastrofrutas/cadastrofrutaspage'
import { ProdutosPage } from './assets/pages/produtos/produtospage'

function App() {

    return (
        <>
            <BrowserRouter>
                <Header />S
                <Routes>
                    <Route element={<HomePage />} path="/" />
                    <Route element={<QuemSomosPage />} path="/quemsomos" />
                    <Route element={<CadastroFrutasPage />} path="/cadfrutas" />
                    <Route element={<ProdutosPage />} path="/produtos" />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App