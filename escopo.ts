let numero:number = 10;

function teste (): void {
    let numero2:number = 5
    let resultado = numero + numero2;
    console.log (`Resultado: ${resultado}`);
}

function outroTeste (): number {
    let numero3:number = 20;
    let resultado:number = numero + numero3
    return resultado;
}

let resOutroTeste: number = outroTeste();

function teste3(x:number): void {
    console.log(`Argumento:${x}`);
}

teste();
outroTeste();
teste3(resOutroTeste);