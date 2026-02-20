function calcular(valorUm, valorDois, escolhaUsuario){
    if(escolhaUsuario == "somar"){
        let somar = Number(valorUm) + Number(valorDois)
        return somar.toFixed(2)
    }else if(escolhaUsuario == "subtrair"){
        let subtrair = Number(valorUm) - Number(valorDois)
        return subtrair.toFixed(2)
    }else if(escolhaUsuario == "multiplicar"){
        let multiplicar = Number(valorUm) * Number(valorDois)
        return multiplicar.toFixed(2)
    }else if(escolhaUsuario == "dividir"){
        let dividir = Number(valorUm) / Number(valorDois)
        if(valor1 == 0 || valor2 == 0){
            console.log("ERRO: Insira uma divisão válida")
        }
        return dividir.toFixed(2)
    }else{
        return false
    }
}

module.exports = {
    calcular
}