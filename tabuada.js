function calcular(){
    //pegar o número vindo do formulário
    var num = parseFloat(document.getElementById("numero").value);
    var resposta = document.getElementById("resposta");
    var tabuada = ``;
    // final determinado...
    for(var i=0; i < 10; i++){
        tabuada += num + " x " + i + " = " +Math.floor (num * i) + "<br/>";   

    }
    resposta.innerHTML = tabuada;
}

function dividir(){}

function multiplicar(){}


