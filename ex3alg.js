//Importar a biblioteca prompt-sync e criar a função (prompt) para ler dados do usuário
const prompt = require("prompt-sync")()

//Instruções ao usuário
console.log("Dado um determinado retângulo, indique as seguintes informações: ")

//Dados de entrada
let undmed = (prompt("Unidade de medida: "))
let base = Number (prompt("Valor da base: "))
let altura = Number (prompt("Valor da sua altura: "))

//Processamento
let area = base * altura
let perimetro = (base * 2) + (altura * 2)

//Definir todos os caracteres da unidade de medida em minúsculo e remover espaçamentos extras no começo e no fim
undmed = undmed.toLowerCase().trim()

//Incluir formas diferentes de digitar unidades de medida, validando a entrada do usuário
let regex = /^(cm|cent[ií]metros?|m|metros?|km|quil[oô]metros?|mm|mil[íi]metros?|hm|hect[ôo]metros?)$/

//Verificação geral das formas de digitação das unidades de medida
if (regex.test(undmed)){
    
    //Seleção específica para cada unidade diferente
    if(undmed.startsWith("mil") || undmed.startsWith("mm")){
        undmed = "mm"
        console.log("O retângulo possui " + area + undmed + "² e " + perimetro + undmed + " de perímetro")
    }
    else if(undmed.startsWith("cent") || undmed.startsWith("cm")){
        undmed = "cm"
        console.log("O retângulo possui " + area + undmed + "² e " + perimetro + undmed + " de perímetro")
    }
    else if(undmed.startsWith("met") || undmed.startsWith("m")){
        undmed = "m"
        console.log("O retângulo possui " + area + undmed + "² e " + perimetro + undmed + " de perímetro")
    }
    else if(undmed.startsWith("hect") || undmed.startsWith("hm")){
        undmed = "hm"
        console.log("O retângulo possui " + area + undmed + "² e " + perimetro + undmed + " de perímetro")
    }
    else if(undmed.startsWith("quil") || undmed.startsWith("km")){
        undmed = "km"
        console.log("O retângulo possui " + area + undmed + "² e " + perimetro + undmed + " de perímetro")
    }
}
//Para o caso em que a unidade analisada não faz parte do regex
else {
    console.log("Digite uma unidade de medida válida!")
}