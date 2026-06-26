let aluno: {nome:string; idade:number; matriculado:boolean;} = {
    nome: "Caio",
    idade: 15,
    matriculado: true
}; 

console.log (aluno);
console.log (`O nome do aluno é ${aluno.nome}`);
console.log (`Nome: ${aluno.nome} 
Idade: ${aluno.idade} `);

if (aluno.matriculado === true) {
    console.log (`O aluno ${aluno.nome} está Matriculado`)
} else {
    console.log (`O aluno ${aluno.nome} não está Matriculado`)
}

// alterando valor do objeto

aluno.idade = 20;

console.log (aluno);

