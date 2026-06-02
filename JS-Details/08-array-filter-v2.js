const estoque = [
    {
        descricao : "Camisa Polo",
        cor : "Verde",
        preco : 29.99,
        perfil : "M",
        quantidade : 10,
        promocao : true
    },
    {
        descricao : "Camisa Polo",
        cor : "Amarela",
        preco : 49.99,
        perfil : "F",
        quantidade : 15
    },
    {
        descricao : "Camisa Polo",
        cor : "Azul",
        preco : 29.99,
        perfil : "M",
        quantidade : 100,
        promocao : true
    },
    {
        descricao : "Camisa Polo",
        cor : "Preto",
        preco : 49.99,
        perfil : "F",
        quantidade : 5,
        promocao : false
    },

];

//Retornar todas as camisetas do Perfil feminino: "F"

// const camisetasFemininas = estoque.filter((camiseta) => {
//      return camiseta.perfil == "F"

// });

// console.log(camisetasFemininas);


let qtdPromocao = 0;
const camisetasPromocao = estoque.filter((item) => {
    if(item.promocao == true){
        qtdPromocao += item.quantidade;
    }
       return item.promocao == true;
});

console.log(`Quantidades de Itens em Promoção: ${qtdPromocao}`)
console.log(camisetasPromocao);