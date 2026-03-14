const readline = require("readline");
const calcularFatorial = require("./model/calcular");

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

entradaDeDados.question("Digite um número para calcular o fatorial: ", function(numero){

    const resultado = calcularFatorial(numero);

    console.log(resultado);

});