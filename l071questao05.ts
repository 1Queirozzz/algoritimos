let vet1a:number [] = [1, 2, 3, 4, 5]
let vet1b:number [] = [];
let exp:number = 2

for (let i:number = 0; i < vet1a.length; i++) {
    vet1b[i] = Math.pow (vet1a[i], exp)
}

console.log (`O vetor original é [${vet1a}] e o vetor solicitado é [${vet1b}]`)
