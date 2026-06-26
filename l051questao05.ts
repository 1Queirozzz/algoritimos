let cont: number = 1;
let num: number

console.log ("Informe um número: ");
num = 2; // resposta do usuario
console.log (`O valor inserido foi ${num}`);

while ( cont <= 10 ) {
    console.log ( `${num} * ${cont} = ${num * cont}` );
    cont++; //É o mesmo que cont = cont + 1
};

