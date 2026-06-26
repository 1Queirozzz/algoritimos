let num1:number = 1;
let acum:number = 0;

do {
    acum = num1 + acum
    num1 = num1 + 1
} while (num1 <= 5);
console.log (acum);

