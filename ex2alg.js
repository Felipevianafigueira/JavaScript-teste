//Importar a biblioteca prompt-sync e criar a função (prompt) para ler dados do usuário
const prompt = require("prompt-sync")()

//Orientação ao usuário
console.log(`Para a conversão de uma determinada medida de temperatura em outras, digite as seguintes informações:`)

//Dados de Entrada
let undtemp = (prompt(`Unidade de temperatura inicial: `))
let valortemp = Number (prompt(`Valor da temperatura: `))

//Normalização da entrada, garantindo que os caracteres fiquem em minúsculo e sem espaçamento extra
undtemp = undtemp.toLocaleLowerCase().trim()

//Criação de variáveis auxiliares que filtram as diferentes formatações para cada nome de temperatura
let regexCelsius = /^(°c|°celsius?|c|celsius?|graus? celsius?)$/
let regexFahrenheit = /^(°f|°fahrenheits?|f|fahrenheit|graus? fahrenheits?)$/ 
let regexKelvin = /^(k|kelvin?|graus? kelvin?)$/

//Criação de variável que define os tipos de temperatura de acordo com a filtragem da entrada
let isCelsius = regexCelsius.test(undtemp)
let isFahrenheit = regexFahrenheit.test(undtemp)
let isKelvin = regexKelvin.test(undtemp)


//Estrutura de seleção de temperatura de acordo com o tipo definido pelas variáveis "is" + validação de valores para Kelvin 
if (isCelsius){
    let c = valortemp
        
    let f = c * (9/5) + 32
    let k = c + 273.15
        
    console.log(`A conversão de ${c}°C resulta em ${f.toFixed(2)}°F e ${k.toFixed(2)}K`)
}
else if (isFahrenheit){
    let f = valortemp
        
    let c = (5/9)*(f - 32)
    let k = c + 273.15
        
    console.log(`A conversão de ${f}°F resulta em ${c.toFixed(2)}°C e ${k.toFixed(2)}K`)
}
else if (isKelvin){
    if(valortemp >= 0){
        let k = valortemp
        
        let c = k - 273.15
        let f = (9/5)* c + 32

        console.log(`A conversão de ${k}K resulta em ${c.toFixed(2)}°C e ${f.toFixed(2)}°F`)
    }
    else{
        console.log(`Digite um valor que seja válido`)
    }
}    
else {
    console.log(`Digite uma unidade de temperatura válida`)
}
