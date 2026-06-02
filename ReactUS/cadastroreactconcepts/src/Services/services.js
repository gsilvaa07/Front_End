import axio from "axios"

//http://localhost:3000

//defini a porta onde a API local está rodando
const apiPort = "3000"

//defini o endereço 
const localApi = "http://localhost:${apiPort}"

const externalApi = null 

//cria o objeto
const api = axio.create({
    baseURL: localApi
})

export default api