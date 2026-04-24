/**
 * Refatoração da função legado para cálculo de descontos.
 * Mantém o comportamento original com maior legibilidade.
 */

const TAXA_VIP_ALTO_VALOR = 0.8;
const TAXA_VIP_BAIXO_VALOR = 0.9;
const TAXA_NORMAL_ALTO_VALOR = 0.95;
const LIMITE_ALTO_VALOR = 500;
const LIMITE_DESCONTO_EXTRA = 1000;
const VALOR_DESCONTO_EXTRA = 50;

function processar(valor, tipoCliente) {
    let valorFinal = 0;

    if (tipoCliente === 'VIP') {
        valorFinal = valor > LIMITE_ALTO_VALOR 
            ? valor * TAXA_VIP_ALTO_VALOR 
            : valor * TAXA_VIP_BAIXO_VALOR;
    } else {
        valorFinal = valor > LIMITE_ALTO_VALOR 
            ? valor * TAXA_NORMAL_ALTO_VALOR 
            : valor;
    }

    if (valorFinal > LIMITE_DESCONTO_EXTRA) {
        valorFinal -= VALOR_DESCONTO_EXTRA;
    }

    return valorFinal;
}

module.exports = { processar };
