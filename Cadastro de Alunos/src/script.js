let alunos = [
    {
    nome: "Nathalia",
    idade: 21,
    curso: "Font-end",
    nota: 10
  },
  {
    nome: "Eduardo",
    idade: 23,
    curso: "Elétrica",
    nota: 9
  },
  {
    nome: "Ana",
    idade: 18,
    curso: "Administração",
    nota: 8
  },
  {
    nome: "Bruno",
    idade: 20,
    curso: "Informática",
    nota: 7
  },
  {
    nome: "Carla",
    idade: 19,
    curso: "Marketing",
    nota: 6
  },
  {
    nome: "Karen",
    idade: 21,
    curso: "Ondontologia",
    nota: 5
  },
  {
    nome: "Gabrielly",
    idade: 15,
    curso: "Química",
    nota: 4
  },
  {
    nome: "Jake",
    idade: 20,
    curso: "Geografia",
    nota: 3
  },
];

console.log("📚 Lista de alunos:\n");

alunos.forEach(aluno => {
  console.log(`✨ ${aluno.nome} | ${aluno.curso} | Nota: ${aluno.nota}`);
});

console.log("\n🎯 Resultado final:\n");

alunos.forEach(aluno => {
  if (aluno.nota >= 7) {
    console.log(`🟢 ${aluno.nome} passou (mandou bem!)`);
  } else {
    console.log(`🔴 ${aluno.nome} não passou`);
  }
});

