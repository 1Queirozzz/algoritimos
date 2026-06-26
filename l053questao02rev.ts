let num1:number = 30
let acum:number = 0

for (let num2:number = 1; num2 <= num1; num2++) {
    acum += num2;
}
console.log (`A Soma dos números de 1 a ${num1} é ${acum}`);