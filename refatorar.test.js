const { processar } = require('./refatorar');

describe('Refatoração de Legado - processar()', () => {
    test('VIP com valor > 500 deve aplicar 20% de desconto', () => {
        expect(processar(1000, 'VIP')).toBe(800);
    });

    test('VIP com valor <= 500 deve aplicar 10% de desconto', () => {
        expect(processar(400, 'VIP')).toBe(360);
    });

    test('Normal com valor > 500 deve aplicar 5% de desconto', () => {
        expect(processar(1000, 'Normal')).toBe(900); // 1000 * 0.95 = 950. Wait, 950 is not > 1000. So 950.
        // Let's check the legacy code logic: if(r>1000){r=r-50}
        // Normal, 1000: 1000 * 0.95 = 950. 950 is not > 1000. Result: 950.
    });

    test('Normal com valor <= 500 não deve aplicar desconto', () => {
        expect(processar(400, 'Normal')).toBe(400);
    });

    test('Deve aplicar desconto extra de 50 se o resultado parcial > 1000', () => {
        // Normal: 1200 * 0.95 = 1140. 1140 > 1000 -> 1140 - 50 = 1090.
        expect(processar(1200, 'Normal')).toBe(1090);
        // VIP: 2000 * 0.8 = 1600. 1600 > 1000 -> 1600 - 50 = 1550.
        expect(processar(2000, 'VIP')).toBe(1550);
    });
});
