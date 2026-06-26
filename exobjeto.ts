// Sprint 2 - aula 14 - material 7 - página 09
// Instanciando (criando) um objeto

let aluno: {nome:string; idade:number; ativo:boolean;} = {
    nome: "João",
    idade: 20,
    ativo: true
}; 

console.log (aluno);
console.log (`O nome do aluno é ${aluno.nome}`);
console.log (`Nome: ${aluno.nome} - Idade: ${aluno.idade} e ele está`);

if (aluno.ativo === true) {
    console.log (`O aluno ${aluno.nome} está ATIVO`)
} else {
    console.log (`O aluno ${aluno.nome} está INATIVO`)
}

// alterando valor do objeto

aluno.idade = 23;

console.log (aluno.idade)


