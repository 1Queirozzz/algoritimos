let vet1: number [] = [ 1, 2, 3, 4, 5]
let soma: number = 0;

for (let i:number = 0; i < vet1.length; i++) {
    soma+=vet1[i];
}
console.log (`A soma dos elementos é igual a ${soma}`);