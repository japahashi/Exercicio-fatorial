function calcularFatorial(numero){

    if(numero == ""){
        return "Entrada vazia.";
    }

    numero = Number(numero);

    if(isNaN(numero)){
        return "Digite apenas números.";
    }

    if(numero == 0){
        return "Não existe fatorial de 0.";
    }

    if(numero == 1){
        return "Digite um número maior que 1.";
    }

    let resultado = 1;
    let conta = "";
    let i = numero;

    while(i >= 1){
        resultado = resultado * i;

        conta += i;

        if(i > 1){
            conta += " x ";
        }

        i--;
    }

    return `Fatorial de ${numero} é ${conta} = ${resultado}`;
}

module.exports = calcularFatorial;