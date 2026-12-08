const {autorizarMisionHulk}=
    require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionHulk');
describe('Autorizacion de mision de hulk', ()=>{
    test('Autoriza la mision si Hulk tiene suficiente energia y control emocional',()=>{
        const energia =60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia,controlEmocional,lesionado);
        expect(resultado).toBeTruthy();
    });
});
