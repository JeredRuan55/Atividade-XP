function ehEmailValido(str) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(str);
}

function ehCPFValido(str) {
    const cpf = str.replace(/[^\d]+/g, '');
    if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}

function ehSenhaForte(str) {
    const temOitoChars = str.length >= 8;
    const temMaiuscula = /[A-Z]/.test(str);
    const temNumero = /[0-9]/.test(str);
    const temEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(str);
    return temOitoChars && temMaiuscula && temNumero && temEspecial;
}

module.exports = { ehEmailValido, ehCPFValido, ehSenhaForte };
