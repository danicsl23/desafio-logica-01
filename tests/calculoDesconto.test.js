//importar a função do calculoDesconto.js
// cria a caixa com o mesmo nome do calculoDesconto.js
// require = importar
//../ significa sair da pasta teste, e entra na SRC / calculoDesconto.js para poder fazer o teste
const { valorFinalDaCompra } = require('../src/calculoDesconto');

const resultadoFinalDaCompra = valorFinalDaCompra(150.00,15.00);

//console.log mostra o resultado no terminal abaixo
console.log(resultadoFinalDaCompra);