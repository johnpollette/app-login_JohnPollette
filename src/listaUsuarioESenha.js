// *************** exercicio Foreach *********************
// lista de usuarios de sistema com nome, login e senha
//criar 2 constantes alem da lista LoginEsperado e senhaEsperada
//se encontrar o usuario com loginesperado existente e a senha igual a senha esperada
//Mostre na tela a palavra logou
const usuarios = [
    {   nome: 'John',
        login: 'john@teste.com',
        senha: '1234'

},
{
        nome: 'Paula',
        login: 'paula@teste.com',
        senha: '4321'
},
{
        nome: 'Thomas',
        login: 'thomas@teste.com',
        senha: '2468'
}]

/*
Preciso de uma função capaz de receber duas entradas:
 Login e Senha. Ela deverá navegar em um lista 
 pre-existente, com 3 usuários e então retornar 
 o texto “Logado com sucesso.” caso exista um 
 usuário  com login e senha iguais aos informados. 
 Caso não exista um usuário com login e 
 senha informados, uma mensagem 
 dizendo “Usuário não encontrado.” 
 deverá ser exibida.
*/

/*
Pensamento logico
1- entradas (o que e informado)
-Login
-Senha

2- Regras (Regras quanto ao que foi informado, 
nao sao regras de negocio)
-Login e senha sao alphanumericos
-

3-Processamnto (Como o computador deve tomar decisoes)
-Se ao percorrer a lista encontrar um usuario com login e senha iguais 
ao informado, retornar "usuario logado com sucesso"
-Se nenhum usuario corresponder apos percorrer toda a lista retornar
"usuario nao encontrado"

4-Saidas (O que o comp deve trazer como resposta)
- usuario logado com sucesso
-usuario nao encontrado

*/ 

export function realizarLogin(login, senha){
    let encontrado = 'Usuário não encontrado.';

    usuarios.forEach(function(usuario){
    if(usuario.login == login && usuario.senha == senha){
    
    encontrado = 'Usuario logado com sucesso';
}


});
return encontrado;
}
