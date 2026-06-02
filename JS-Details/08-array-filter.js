//Utilizado para filtrar um elemento dentro de um array. Retorna apenas o encontrado, veja :
const numeros = [5, 10, 14, 77, 10, 67, 5, 10];

const numeroEncontrado = numeros.filter((n) => {
    return n == 10;
});


const nomes = [
    "Gustavo",
     "Davi", 
     "Loras", 
     "Pea", 
     "Laura", 
     "Prefeito",
     "Hugo",
     "Marcos",
     "João",
     "Lívia",
     "Pedro",
     "Matheus",
    
    ];

//     //Nomes com até 3 letras ou exatamente 6 letras
//     pessoasLegais = nomes.filter((nome) => {
//        return nome.length <=3 || nome.length == 6 ;
//     });
// console.log(pessoasLegais);


    //Nomes com até 3 letras ou exatamente 6 letras
    pessoasLetraN = nomes.filter((nome) => {
      
       //começa no caracter zero e atrás somente 1 caracter
       const primeiraLetra = nome.substring(0,1);
       return primeiraLetra == "M" || primeiraLetra == "L";
    });

console.log(pessoasLetraN);