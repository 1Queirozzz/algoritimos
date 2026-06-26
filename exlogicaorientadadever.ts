class Carro {
    marca:string
    modelo:string
    ano:number

    constructor (marca:string, modelo:string, ano:number) {
        this.marca = marca
        this.modelo = modelo
        this.ano = ano
    }
    exibirDetalhes(): void{
        console.log(`${this.marca}: ${this.modelo} - ${this.ano}`);
    }

}

let carro1 = new Carro ("Fiat", "Palio", 2009);
carro1.exibirDetalhes();
let carro2 = new Carro ("VW", "Polo", 2006);
carro2.exibirDetalhes();