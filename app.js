const readline = require('readline')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Qual é o valor 1? ', function(valor1) {
    let valorUm = valor1

    entradaDeDados.question('Qual é o valor 2? ', function(valor2) {
        let valorDois = valor2

        entradaDeDados.question('Qual operação você quer fazer? :', function(operacao) {
            let escolhaUsuario = operacao

        let validarApp = require('./modulo/validar.js')
        let validarOperador = require('./modulo/validar.js')

        let retorno = validarOperador.validarOperador(valorUm, valorDois, escolhaUsuario)
        console.log(retorno)

        let retorno2 = validarOperador.validarOperador(valorUm, valorDois, escolhaUsuario)
            


        })
    })

})