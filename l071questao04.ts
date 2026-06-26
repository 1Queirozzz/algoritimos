let vet1a:number [] = [1, 2, 3, 4, 5, 6, 7, 8];
let vet1b:number [] = [];

for (let i:number =  0; i < vet1a.length;i++){
    vet1b[i] = (vet1a[i] * 3);
    console.log (`${vet1a[i]} * 3 = ${vet1b[i]}`);
}

