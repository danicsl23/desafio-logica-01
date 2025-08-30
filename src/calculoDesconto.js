//função que após o usuário digitar o valor da compra e o valor do desconto, ele mostra o resultado final da compra.
function valorFinalDaCompra(valorCompra, valorDesconto){
    const resultado = valorCompra - valorDesconto;
    return resultado;
}

//mostre para o mundo... exportar
module.exports = {
    valorFinalDaCompra    
}