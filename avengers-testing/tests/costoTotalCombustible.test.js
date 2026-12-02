const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible eventual', () => {
    const resultado = costoTotalCombustible(100, 1, 0.15);
    expect(resultado).toBe(115);
});

test('costoTotalCombustible urgente', () => {
    const resultado = costoTotalCombustible(200, 2, 0.15);
    expect(resultado).toBe(460);
});