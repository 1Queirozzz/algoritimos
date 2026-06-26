let base:number = 2;
let expoente:number = 3;
let res: number = 1;

    for(let i = 1; i <= expoente ; i++) {
        res *=base;
    }

    console.log (`A ${base} elevado a ${expoente} = ${res}`);