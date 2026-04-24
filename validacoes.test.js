const { ehEmailValido, ehCPFValido, ehSenhaForte } = require('./validacoes');

describe('Validações de E-mail', () => {
  test('Deve validar e-mail correto', () => expect(ehEmailValido('contato@empresa.com')).toBe(true));
  test('Deve rejeitar e-mail sem @', () => expect(ehEmailValido('contatoempresa.com')).toBe(false));
  test('Deve rejeitar e-mail sem domínio', () => expect(ehEmailValido('contato@')).toBe(false));
  test('Deve rejeitar e-mail vazio', () => expect(ehEmailValido('')).toBe(false));
  test('Deve aceitar e-mail com subdomínio', () => expect(ehEmailValido('user@mail.edu.br')).toBe(true));
});

describe('Validações de CPF', () => {
  test('Deve validar CPF real válido', () => expect(ehCPFValido('12345678909')).toBe(true));
  test('Deve rejeitar CPF com dígitos repetidos', () => expect(ehCPFValido('11111111111')).toBe(false));
  test('Deve rejeitar CPF com dígitos verificadores errados', () => expect(ehCPFValido('12345678900')).toBe(false));
  test('Deve rejeitar CPF com menos de 11 dígitos', () => expect(ehCPFValido('12345')).toBe(false));
  test('Deve validar outro CPF real válido', () => expect(ehCPFValido('52998224725')).toBe(true));
});

describe('Validações de Senha Forte', () => {
  test('Deve aceitar senha com 8+ caracteres, maiúscula, número e especial', () => expect(ehSenhaForte('XP@2024senha')).toBe(true));
  test('Deve rejeitar senha sem maiúscula', () => expect(ehSenhaForte('xp@2024senha')).toBe(false));
  test('Deve rejeitar senha sem número', () => expect(ehSenhaForte('XP@senha')).toBe(false));
  test('Deve rejeitar senha sem caractere especial', () => expect(ehSenhaForte('XP2024senha')).toBe(false));
  test('Deve rejeitar senha curta', () => expect(ehSenhaForte('XP@1')).toBe(false));
});
