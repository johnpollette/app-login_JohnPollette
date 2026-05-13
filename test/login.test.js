import{ realizarLogin } from '../src/listaUsuarioESenha.js';
import assert from 'node:assert';

describe('Testes do modulo de login', () => {
    describe('testes da funcao realizarlogin', () => {
        it('Deve retornar logado com sucesso quando usuario com login e senha fornecida forem encontrados', ()=> {

            //act
                const resultado = realizarLogin('john@teste.com', '1234' );
            //assert
                assert.equal(resultado, 'Usuario logado com sucesso');
        });

         it('Deve retornar usuario nao encontrado quando usuario com login e senha fornecida nao forem encontrados', ()=> {
         //act
                const resultado = realizarLogin('john@teste.com', '3216' );
            //assert
                assert.equal(resultado, 'Usuário não encontrado.');

        });

    });
});