const numeros = [
    50,
    200,
    250,
    800,
    992.87,
    800,
    500,
    9876,
    99,
    134
];

//Rodar o map gerando um arry com o dobro dos números do original 
const numerosMultiplicados = numeros.map((num) => {
    return num * 2;
});

console.log(`Array Modificado:`);
console.log();//pula uma linha

//após, exiba o valores do array dobro no console utilizando o foreach
let textoResultado = "";
numerosMultiplicados.forEach((num) => {
    textoResultado += `${num} | `;
    
});

textoResultado = textoResultado.substring(0, textoResultado.length -3);             
console.log(textoResultado);

