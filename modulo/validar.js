function validarApp (valorUm, valorDois, escolhaUsuario){
    
    if(valorUm == "" || valorDois == ""){
        return false
    }else if (isNaN(valorUm) || isNaN(valorDois)){
        return false

    } 
    
    
    
    if(escolhaUsuario == ""){
        return false
    } else if(escolhaUsuario == "somar") {
        return true
    } else if(escolhaUsuario == "subtrair"){
        return true
    } else if(escolhaUsuario == "multiplicar"){
        return true
    } else if(escolhaUsuario == "dividir"){
        return true
    }else{
        return false
    }

}



module.exports ={
    validarApp
}