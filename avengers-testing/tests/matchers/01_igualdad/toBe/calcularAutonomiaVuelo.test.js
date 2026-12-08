const { calcularAutonomiaVuelo } =
    require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiaVuelo');
describe('autonomia de vuelo de Iron Man',()=>{
    test('calculo los minutos de vuelo', ()=>{
        const energia = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVuelo(energia,consumo);
        expect(resultado).toBe(17);
    });

    test('calculo los minutos de vuelo con reserva',()=>{
        const resultado =
            calcularAutonomiaVuelo(20,5);
        expect(resultado).toBe(1);
    });

    test('calculo los minutos de vuelo con reserva insuficiente', ()=>{
        const resultado =
            calcularAutonomiaVuelo(15,5);
        expect(resultado).toBe(0);
    });

});
