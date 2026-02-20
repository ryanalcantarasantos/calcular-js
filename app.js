const readline = require('readline')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Qual é o valor 1? ', function(valor1) {
    let valorUm = Number(valor1.replace(',', '.'))

    entradaDeDados.question('Qual é o valor 2? ', function(valor2) {
        let valorDois = Number(valor2.replace(',', '.'))

        entradaDeDados.question('Qual operação você quer fazer? :', function(operacao) {
            let escolhaUsuario = operacao

        let valido = require('./modulo/validar.js')
        let calculo = require ('./modulo/calculo.js')
        
            
        let retorno = valido.validarApp(valorUm, valorDois, escolhaUsuario)
        let retornoDois = calculo.calcular(valorUm, valorDois, escolhaUsuario)

        console.log(retorno)
        console.log(retornoDois.replace('.', ','))


        })
    })

})