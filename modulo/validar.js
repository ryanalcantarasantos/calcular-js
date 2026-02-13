function validarApp(valor1, valor2, escolhaUsuario) {
    if (valor1 == '' || valor2 == '' || escolhaUsuario == '' || isNaN(valor1) || isNaN(valor2)) {
        return false
        
    }else{
        return true
    }
}

function validarOperador(escolhaUsuario) {

    if (escolhaUsuario == 'somar'){
        return true

    }else if (escolhaUsuario == 'subtrair'){
        return true

    }else if (escolhaUsuario == 'multiplicar'){
        return true

    }else if (escolhaUsuario == 'dividir'){
        return true

    }else{
        console.log('Operador inválido')
        return false
    } 
}

module.exports ={
    validarApp,
    validarOperador
}