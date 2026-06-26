let num: number;
let div4: number; // vou testar se num é divisivel por 4
let div5: number; // vou testar se num é divisível por 5

// Perguntando o numero para alguém
num = 200;

div4 = num % 4; // div4 recebe resto da divisão de num por 4
div5 = num % 5; // diva5 recebe resto da divisao de num por 5

if (div4 === 0 && div5 === 0) {
    console.log (`O resultado das divisões são ${num / 4} e ${num / 5}`)
} else {
    console.log(`Valor não divisível por 4 e 5`)
}