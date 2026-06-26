let nota1, nota2, nota3, nota4, media: number

console.log("Informe a primeira nota: ");
nota1 = 7.5;
console.log("Informe a segunda nota: ");
nota2 = 6;
console.log("Informe a terceira nota: ");
nota3 = 4;
console.log("Informe a quarta nota: ");
nota4 = 10;

media = (nota1 + nota2 + nota3 + nota4) /4;

if (media >= 5 ) {
    console.log(`A sua média é ${media} e você está Aprovado`)
} else {
    console.log(`Sua média é ${media} e você está Reprovado`)
};