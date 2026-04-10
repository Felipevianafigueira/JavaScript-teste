const prompt = require("prompt-sync")();

//Instruções para o usuário
console.log("Dado um determinado sistema de avaliação em que as notas possuem pesos 2, 3 e 5, respectivamente, digite as seguintes informações: ")

//Dados de entrada
let nomedis = (prompt("Nome completo do aluno: "))
let curso = (prompt("Curso: "))
let semestre = (prompt("Semestre: "))
let n1 = Number (prompt("Primeira nota: "));
let n2 = Number (prompt("Segunda nota: "));
let n3 = Number (prompt("Terceira nota: "));

//Processamento
let media = (n1 * 2 + n2 * 3 + n3 * 5)/10
media = media.toFixed(2)

//Verificação de aprovação + exibição da média final
if (media >= 6){
    console.log("O aluno " + nomedis + ", do curso " + curso + "/" + semestre +" semestre, foi aprovado!")
} 
else {
    let diferença = 6 - media
    diferença = diferença.toFixed(2)
    console.log("O aluno " + nomedis + ", do curso " + curso + ", " + semestre +" semestre, foi reprovado por " + diferença + " pontos")
}
console.log("A média final é " + media)