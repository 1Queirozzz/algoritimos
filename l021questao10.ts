let valor:number;
let taxa:number;
let dias:number;
let prestação:number;

//Informe o valor gasto, a taxa, a quantidade de dias e veja qual será o valor em uma possível prestação atrasada

valor = 100
taxa = 10
dias = 20

prestação = valor + (valor * (taxa / 100) * dias);

console.log(`A prestação em caso de um atraso de ${dias} dias é ${prestação} reais`);