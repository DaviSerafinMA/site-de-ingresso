// passo a passo do projeto
// 1 obter o tipo de ingresso
// 2 obter a quantidade de ingressos
// 3 obter subtrair o ingresso comprado no site


function comprar(){
    let tipoIngresso = document.getElementById('tipo-ingresso').value
    let qtd = parseInt(document.getElementById('qtd').value)
    let ingressoId = `qtd-${tipoIngresso}`

    let ingresso = document.getElementById(ingressoId)
    console.log(qtd)
    console.log(ingresso)
    let subtrair = parseInt(ingresso.textContent)-qtd
    
    if(subtrair>=0){
    ingresso.textContent = subtrair
    }else{
        alert("A quantidade solicitada não está disponivel")
    }
}
    